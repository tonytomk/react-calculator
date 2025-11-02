import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef, GridValueFormatterParams } from '@mui/x-data-grid';
import { calculateInvestmentResults } from '../util/investment';
import type { InvestmentYearResult, InvestmentInput } from '../util/investment';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

type Props = { userInput?: InvestmentInput };

export default function ResultsGrid({ userInput }: Props) {
  const rows: InvestmentYearResult[] = calculateInvestmentResults(userInput);
  const columns: GridColDef[] = [
    { field: 'year', headerName: 'Year', width: 100 },
    {
      field: 'interest',
      headerName: 'Interest Earned',
      width: 180,
      valueFormatter: (params: GridValueFormatterParams<number>) => inrFormatter.format(Number(params.value)),
    },
    {
      field: 'valueEndOfYear',
      headerName: 'End of Year Value',
      width: 220,
      valueFormatter: (params: GridValueFormatterParams<number>) => inrFormatter.format(Number(params.value)),
    },
    {
      field: 'annualInvestment',
      headerName: 'Annual Investment',
      width: 180,
      valueFormatter: (params: GridValueFormatterParams<number>) => inrFormatter.format(Number(params.value)),
    },
  ];

  const gridRows = rows.map((r) => ({ id: r.year, ...r }));

  return (
    <div id="result" className='grid-style'>
      <DataGrid
        rows={gridRows}
        columns={columns}
        pageSizeOptions={[5, 10, 25]}
        initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
        disableRowSelectionOnClick
        sx={{ backgroundColor: '#75a26eff' }}
      />
    </div>
  );
}
