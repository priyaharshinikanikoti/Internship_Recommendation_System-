from pathlib import Path
import pandas as pd
DATA = Path(__file__).resolve().parents[1] / "data"
for f in sorted(DATA.rglob("*.csv")):
    d = pd.read_csv(f, low_memory=False)
    print(f.relative_to(DATA), d.shape)
    print("   ", ", ".join(d.columns))
