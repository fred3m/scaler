import numpy as np
from astropy.table import Table

tbl = Table.read("input_ss_data.csv", format="ascii")
columns = tbl["Measurement"]

new_tbl = Table()
new_tbl["Planet"] = tbl.colnames[1:]

for n,c in enumerate(columns):
    data = [t.replace(",","").replace("*","") for t in tbl[n].as_void()][1:]
    
    if "Yes" in data or "yes" in data:
        new_tbl[c] = np.array([True if d.lower()=="yes" else False for d in data])
    else:
        for n,d in enumerate(data):
            if "unknown" in d.lower():
                data[n] = np.nan
        new_tbl[c] = np.array(data).astype(float)

new_tbl.write("ss_data.csv")