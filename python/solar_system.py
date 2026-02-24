from collections import OrderedDict

import numpy as np
from astropy.table import Table

# planet data from https://nssdc.gsfc.nasa.gov/planetary/factsheet/
# sun data from https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html had to be added by hand

planet_data = Table.read("planet_data.csv")

# Conversions
au_to_km = 1.496e8
lyr_to_km = 9.461e12
mi_to_km = 1.60934
earth_to_km = planet_data["Diameter (km)"][planet_data["Planet"]=="EARTH"][0]
moon_to_km = planet_data["Distance from Sun (106 km)"][planet_data["Planet"]=="MOON"][0]*1e6
mi_to_ft = 5280
fb_to_ft = 300 # football fields
ft_to_mm = 304.8
pc_to_km = 3.08e13

#Objects to use for scale comparisons
objects = OrderedDict([
    ("giant beach ball", (9, "ft")),
    ("large beach ball", (6, "ft")),
    ("beach ball", (24, "in")),
    ("basketball", (9.55, "in")),
    ("soccer ball", (8.65, "in")),
    ("large cantaloupe", (7, "in")),
    ("medium cantaloupe", (6, "in")),
    ("grape fruit", (5, "in")),
    ("apple", (3, "in")),
    ("nectarine", (2.5, "in")),
    ("large strawberry", (2, "in")),
    ("small strawberry", (.75, "in")),
    ("raspberry", (.6, "in")),
    ("blueberry", (.5, "in")),
])

other_distances = [
    ("Asteroid Belt Inner", 2.06, "AU", au_to_km, None),
    ("Asteroid Belt Outer", 3.27, "AU", au_to_km, None),
    ("Asteroid avg separation", 600000, "miles", mi_to_km,
                                "{0:.1f} times distance to the moon".format(600000*mi_to_km/moon_to_km)),
    #("Ceres", 590, "miles", mi_to_km, "diameter is a little bigger than Texas"),
    ("Kuiper Belt Inner", 30, "AU", au_to_km, None),
    ("Kuiper Belt Outer", 50, "AU", au_to_km, None),
    ("Voyager 1", 138.8, "AU", au_to_km, "Nassau Hall"),
    ("Oort Cloud Inner", 5000, "AU", au_to_km, "Mercer County Park"),
    ("Oort Cloud Outer", 50000, "AU", au_to_km, "Atlantic City"),
    ("Alpha Centauri", 4.367, "Light yr", lyr_to_km, "Toronto"),
    ("Galactic Center", 8, "kpc", 1000*pc_to_km, "10 times moon distance"),
    ("Andromeda Galaxy", 766, "kpc", 1000*pc_to_km, "?"),
]

def display_distance_info(obj, dist, unit, scale, comparison):
    """Display object distances using best units

    `dist` is in km, `scale` is to convert dist to feet
    """
    if unit=="km":
        if dist>au_to_km/10:
            d = dist/au_to_km
            u = "AU"
        else:
            d = dist/earth_to_km
            u = "Earths"
    else:
        d = dist
        u = unit

    dc = dist*scale
    if dc>=mi_to_ft:
        sd = dc/5280
        sunit = "mi"
    #elif dc>300:
    #    sd = dc/300
    #    sunit = "football fields"
    elif dc>=1:
        sd = dc
        sunit = "ft"
    else:
        sd = dc*12
        sunit = "in"
    msg = "{0}: {1:.1f} {2}".format(obj, d, u)
    msg += ", {0:.1f} {1} at this scale".format(sd, sunit)
    if comparison is not None:
        msg += ", or the distance to {0}".format(comparison)
    print(msg)

def get_nearest_obj(diameter, unit):
    """Get the object nearest in size for a given diameter
    """
    if unit=="ft":
        d = diameter*12
    elif unit=="mm":
        d = diameter*12/ft_to_mm
    elif unit=="in":
        d = diameter
    ref_obj = []
    ref_size = []
    for obj, val in objects.items():
        s, unit = val
        if unit=="ft":
            s = s*12
        ref_obj.append(obj)
        ref_size.append(s)
    ref_size = np.array(ref_size)
    diff = np.abs(d-ref_size)
    idx = np.argmin(diff)
    if diff[idx]>1.5*d:
        return None
    obj = list(objects.keys())[idx]
    return obj

def display_object_sizes(obj, diameter, scale):
    """Display object diameters using best units

    `diameter` should be in km, scale converts `diameter` to `ft`
    """
    if obj=="EARTH":
        d = diameter
        u = "km"
    if diameter>earth_to_km/10:
        d = diameter/earth_to_km
        u = "earths"

    dc = diameter*scale
    if dc<1/12/4:
        sd = dc*ft_to_mm
        su = "mm"
    elif dc<2:
        sd = dc*12
        su = "in"
    else:
        sd = dc
        su = "ft"
    msg = "{0}: {1:.1f} {2}".format(obj, d, u)
    msg += ", {0:.1f} {1} at this scale".format(sd, su)
    obj = get_nearest_obj(sd, su)
    if obj is not None:
        msg += ", or ~ a {0}".format(obj)
    print(msg)

def get_scale(ref_obj=None, scale_size=None, scale_type="diameter"):
    if ref_obj.upper() in planet_data["Planet"]:
        pidx = planet_data["Planet"]==ref_obj.upper()
        if scale_type=="diameter" or scale_type=="radius":
            ref_diameter = planet_data["Diameter (km)"][pidx][0]
            scale = scale_size/ref_diameter
            if scale_type=="radius":
                scale = scale*2
        elif scale_type=="distance":
            ref_distance = planet_data["Distance from Sun (106 km)"][pidx][0]*1e6
            scale = scale_size/ref_distance
        else:
            raise ValueError("Expected scale_type to be 'diameter', 'radius', or 'distance'")
    else:
        raise ValueError("Expected ref_obj in {0}".format(planet_data["Planet"]))
    return scale

def get_ss_scale(ref_obj="Neptune", scale_size=200, scale_type="distance"):
    """Width is in ft
    """
    scale = get_scale(ref_obj, scale_size, scale_type)
    for row in planet_data:
        obj = row["Planet"]
        if obj != "SUN":
            dist = row["Distance from Sun (106 km)"]
            display_distance_info(obj, dist*1e6, "km", scale, None)
    for obj, dist, unit, conversion, comparison in other_distances:
        display_distance_info(obj, dist, unit, conversion*scale, comparison)
    return

def get_planet_scale(ref_obj, scale_size=8, scale_type="diameter"):
    """Scale the planets (and other ss objects)
    """
    scale = get_scale(ref_obj, scale_size, scale_type)

    for row in planet_data:
        obj = row["Planet"]
        diameter = row["Diameter (km)"]
        display_object_sizes(obj, diameter, scale)
    return

if __name__ == "__main__":
    print("Solar system scale")
    get_ss_scale()
    print("\nObject diameters at solar system scale")
    get_planet_scale("NEPTUNE", 200, "distance")
    print("\n\n\nObject diameters at planet scale")
    get_planet_scale("Sun", 8)
    print("\nSolar system at this scale")
    get_ss_scale("Sun", 8, "diameter")