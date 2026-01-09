import pandas as pd

input_df = pd.read_csv('sample-data/messy_input.csv')
output_df = pd.read_csv('output.csv')

assert len(output_df) <= len(input_df)
assert output_df.isnull().sum().sum() == 0

print("Validation successful")