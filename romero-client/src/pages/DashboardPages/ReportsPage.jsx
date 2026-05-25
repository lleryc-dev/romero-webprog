// import React from 'react';
// import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
// import { LineChart, ScatterChart, RadarChart } from '@mui/x-charts';

// function ReportsPage() {
//     return (
//         <Box sx={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
//             <Box sx={{ mb: 4 }}>
//                 <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
//                     Reports
//                 </Typography>
//             </Box>

//             <Stack direction={{ xs: 'column', lg: 'row' }} spacing={3} sx={{ mb: 5 }}>

//                 {/* Revenue Trend */}
//                 <Card sx={{
//                     flex: 1.4,
//                     borderRadius: 4,
//                     border: '1px solid #ececec',
//                     boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
//                 }}>
//                     <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#18181b' }}>
//                             Revenue Trend
//                         </Typography>

//                         <Box sx={{
//                             width: '100%',
//                             overflowX: 'auto',
//                             display: 'flex',
//                             justifyContent: 'center',
//                         }}>
//                             <LineChart
//                                 height={260}
//                                 width={380}
//                                 series={[{
//                                     data: [12, 18, 15, 24, 30, 38],
//                                     color: '#64748b',
//                                     area: true,
//                                 }]}
//                                 xAxis={[{
//                                     scaleType: 'point',
//                                     data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
//                                 }]}
//                             />
//                         </Box>
//                     </CardContent>
//                 </Card>

//                 {/* Team Performance */}
//                 <Card sx={{
//                     flex: 1,
//                     borderRadius: 4,
//                     border: '1px solid #ececec',
//                     boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
//                 }}>
//                     <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#18181b' }}>
//                             Team Performance
//                         </Typography>
//                         <Box sx={{
//                             width: '100%',
//                             overflowX: 'auto',
//                             display: 'flex',
//                             justifyContent: 'center',
//                         }}>
//                             <RadarChart
//                                 height={320}
//                                 width={360}
//                                 margin={{ top: 60, bottom: 60, left: 80, right: 80 }}
//                                 series={[{
//                                     label: 'Performance',
//                                     data: [80, 65, 75, 90, 70],
//                                     color: '#94a3b8',
//                                 }]}
//                                 radar={{
//                                     metrics: [
//                                         'Sales',
//                                         'Marketing',
//                                         'Support',
//                                         'Operations',
//                                         'Development',
//                                     ],
//                                 }}
//                                 sx={{
//                                     '& text': {
//                                         fill: '#374151',
//                                         fontSize: 12,
//                                         fontWeight: 500,
//                                     },
//                                 }}
//                             />
//                         </Box>
//                     </CardContent>
//                 </Card>
//             </Stack>

//             {/* Scatter Analytics */}
//             <Card sx={{
//                 borderRadius: 4,
//                 border: '1px solid #ececec',
//                 boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
//                 mb: 5,
//             }}>
//                 <CardContent sx={{ p: { xs: 2, sm: 3 } }}>

//                     <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#18181b' }}>
//                         User Activity Distribution
//                     </Typography>

//                     <Box sx={{
//                         width: '100%',
//                         overflowX: 'auto',
//                         display: 'flex',
//                         justifyContent: 'center',
//                     }}>
//                         <ScatterChart
//                             height={320}
//                             width={700}
//                             series={[{
//                                 label: 'Activity',
//                                 color: '#64748b',
//                                 data: [
//                                     { x: 5, y: 20, id: 1 },
//                                     { x: 10, y: 35, id: 2 },
//                                     { x: 15, y: 45, id: 3 },
//                                     { x: 20, y: 55, id: 4 },
//                                     { x: 25, y: 70, id: 5 },
//                                     { x: 30, y: 82, id: 6 },
//                                 ],
//                             }]}
//                         />
//                     </Box>
//                 </CardContent>
//             </Card>
//         </Box>
//     );
// }

// export default ReportsPage;


import { useRef } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { Gauge } from '@mui/x-charts/Gauge';
import { PieChart } from '@mui/x-charts/PieChart';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    {
        field: 'firstName',
        headerName: 'First Name',
        width: 150,
        editable: true,
    },
    {
        field: 'lastName',
        headerName: 'Last Name',
        width: 150,
        editable: true,
    },
    {
        field: 'age',
        headerName: 'Age',
        type: 'number',
        width: 110,
        editable: true,
    },
    {
        field: 'fullName',
        headerName: 'Full Name',
        description: 'This column has a value getter and is not sortable.',
        sortable: false,
        width: 160,
        valueGetter: (value, row) => `_${row.firstName || ''} ${row.lastName || ''}`,
    },
];

const rows = [
    { id: 1, lastName: 'Snow', firstName: 'Jon', age: 14 },
    { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 31 },
    { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 31 },
    { id: 4, lastName: 'Stark', firstName: 'Arya', age: 11 },
    { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
    { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
    { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
    { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
    { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

const ReportsPage = () => {
    const printRef = useRef(null);

    const handlePrint = () => {
        const printContent = printRef.current;

        if (!printContent) {
            return;
        }

        const printWindow = window.open('', '_blank', 'width=1200,height=900');

        if (!printWindow) {
            return;
        }

        const headMarkup = Array.from(
            document.querySelectorAll('style, link[rel="stylesheet"]')
        )
            .map((node) => node.outerHTML)
            .join('');

        const exportedAt = new Intl.DateTimeFormat('en-US', {
            dateStyle: 'long',
            timeStyle: 'short',
        }).format(new Date());

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="en">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Print Report</title>
                    ${headMarkup}
                    <style>
@page {
    size: A4;
    margin: 14mm;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background: #f4f4f5;
    font-family: Inter, Arial, Helvetica, sans-serif;
    color: #18181b;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
}

.report-shell {
    padding: 32px;
}

.report-header {
    background: #ffffff;
    border: 1px solid #e4e4e7;
    border-radius: 18px;
    padding: 28px;
    margin-bottom: 24px;
}

.report-header h1 {
    margin: 0;
    font-size: 32px;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #111827;
}

.report-header .subtitle {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.7;
    color: #71717a;
}

.report-meta {
    margin-top: 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}

.meta-chip {
    border: 1px solid #e4e4e7;
    background: #fafafa;
    border-radius: 999px;
    padding: 8px 14px;
    font-size: 12px;
    color: #52525b;
}

.report-content {
    display: flex;
    flex-direction: column;
    gap: 22px;
}

.report-content .MuiCard-root {
    border: 1px solid #e4e4e7 !important;
    border-radius: 18px !important;
    box-shadow: none !important;
    background: #ffffff !important;
    overflow: hidden;
    break-inside: avoid;
    page-break-inside: avoid;
}

.report-content .MuiCardContent-root {
    padding: 24px !important;
}

.report-content .MuiTypography-h6 {
    font-size: 18px !important;
    font-weight: 700 !important;
    color: #18181b !important;
    margin-bottom: 6px !important;
}

.report-content .MuiTypography-body2 {
    color: #71717a !important;
    line-height: 1.7 !important;
}

.report-content svg {
    width: 100% !important;
}

.report-content .MuiDataGrid-root {
    border: none !important;
}

.report-content .MuiDataGrid-columnHeaders {
    background: #fafafa !important;
}

.report-content .MuiDataGrid-cell,
.report-content .MuiDataGrid-columnHeader {
    border-color: #f1f5f9 !important;
}

.report-footer {
    margin-top: 28px;
    text-align: center;
    font-size: 12px;
    color: #71717a;
}

@media print {
    body {
        background: #ffffff;
    }

    .report-shell {
        padding: 0;
    }

    .report-header {
        border-radius: 0;
    }
}
</style>
                </head>
                <body>
                <main class="report-shell">
                    <header class="report-header">
    <h1>Report Summary</h1>

    <p class="subtitle">
        Analytics overview for generated reports,
        category breakdown, and completion performance.
    </p>

    <div class="report-meta">
        <div class="meta-chip">
            Generated Report
        </div>

        <div class="meta-chip">
            Prepared on ${exportedAt}
        </div>
    </div>
</header>
                    <section class="report-content">
                        ${printContent.outerHTML}
                    </section>
                </main>
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    };
    return (
        <Box sx={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>

            {/* Header */}
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', md: 'center' }}
                spacing={2}
                sx={{ mb: 4 }}
            >

                <Box>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            color: '#111827',
                            mb: 1,
                        }}
                    >
                        Reports
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{ color: '#6b7280' }}
                    >
                        Reports analytics overview showing generated reports,
                        category breakdown, and current completion performance.
                    </Typography>
                </Box>

                <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                    <Button variant="contained">
                        Generate
                    </Button>

                    <Button variant="outlined" onClick={handlePrint}>
                        Export
                    </Button>

                    <Button variant="outlined">
                        Filter
                    </Button>
                </Stack>

            </Stack>

            {/* Content */}
            <Stack ref={printRef} spacing={3}>

                {/* Bar Chart */}
                <Card
                    sx={{
                        borderRadius: 4,
                        border: '1px solid #ececec',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                    }}
                >
                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>

                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: '#18181b',
                            }}
                        >
                            Monthly Report Output
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                color: '#6b7280',
                                mb: 3,
                            }}
                        >
                            This chart compares how many reports were generated
                            and completed across the last four months.
                        </Typography>

                        <Box
                            sx={{
                                width: '100%',
                                overflowX: 'auto',
                                display: 'flex',
                                justifyContent: 'center',
                            }}
                        >

                            <BarChart
                                colors={['#64748b', '#cbd5e1']}
                                series={[
                                    { data: [18, 24, 20, 27], label: 'Generated' },
                                    { data: [12, 19, 17, 23], label: 'Completed' },
                                ]}
                                height={280}
                                xAxis={[
                                    {
                                        data: ['January', 'February', 'March', 'April'],
                                        scaleType: 'band',
                                        label: 'Months',
                                    },
                                ]}
                            />

                        </Box>

                    </CardContent>
                </Card>

                {/* Pie + Gauge */}
                <Stack
                    direction={{ xs: 'column', lg: 'row' }}
                    spacing={3}
                >

                    {/* Pie Chart */}
                    <Card
                        sx={{
                            flex: 1,
                            borderRadius: 4,
                            border: '1px solid #ececec',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                        }}
                    >
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>

                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 600,
                                    mb: 1,
                                    color: '#18181b',
                                }}
                            >
                                Report Category Share
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{
                                    color: '#6b7280',
                                    mb: 3,
                                }}
                            >
                                Distribution of report requests by category.
                            </Typography>

                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    overflowX: 'auto',
                                }}
                            >

                                <PieChart
                                    colors={['#475569', '#94a3b8', '#cbd5e1', '#e2e8f0']}
                                    series={[
                                        {
                                            data: [
                                                { id: 0, value: 14, label: 'Sales' },
                                                { id: 1, value: 10, label: 'Users' },
                                                { id: 2, value: 8, label: 'Inventory' },
                                                { id: 3, value: 6, label: 'Finance' },
                                            ],
                                        },
                                    ]}
                                    width={280}
                                    height={220}
                                />

                            </Box>

                        </CardContent>
                    </Card>

                    {/* Gauge */}
                    <Card
                        sx={{
                            flex: 1,
                            borderRadius: 4,
                            border: '1px solid #ececec',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                        }}
                    >
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>

                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 600,
                                    mb: 1,
                                    color: '#18181b',
                                }}
                            >
                                Completion Rate
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{
                                    color: '#6b7280',
                                    mb: 3,
                                }}
                            >
                                Percentage of reports completed on time.
                            </Typography>

                            <Box
                                sx={{
                                    minHeight: 220,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >

                                <Gauge
                                    width={180}
                                    height={180}
                                    value={78}
                                />

                            </Box>

                        </CardContent>
                    </Card>

                </Stack>

                {/* DataGrid */}
                <Card
                    sx={{
                        borderRadius: 4,
                        border: '1px solid #ececec',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                        overflow: 'hidden',
                    }}
                >
                    <CardContent sx={{ p: 0 }}>

                        <Box
                            sx={{
                                px: 3,
                                py: 2.5,
                                borderBottom: '1px solid #ececec',
                            }}
                        >

                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 600,
                                    color: '#18181b',
                                }}
                            >
                                Reports Data
                            </Typography>

                        </Box>

                        <Box
                            sx={{
                                height: 420,
                                width: '100%',
                            }}
                        >

                            <DataGrid
                                rows={rows}
                                columns={columns}
                                experimentalFeatures={{ newEditingApi: true }}
                                initialState={{
                                    pagination: {
                                        paginationModel: {
                                            pageSize: 5,
                                        },
                                    },
                                }}
                                pageSizeOptions={[15]}
                                checkboxSelection
                                disableRowSelectionOnClick
                                sx={{
                                    border: 0,

                                    '& .MuiDataGrid-columnHeaders': {
                                        backgroundColor: '#f9fafb',
                                        borderBottom: '1px solid #ececec',
                                    },

                                    '& .MuiDataGrid-row:hover': {
                                        backgroundColor: '#fafafa',
                                    },
                                }}
                            />

                        </Box>

                    </CardContent>
                </Card>

            </Stack>

        </Box>
    );
};

export default ReportsPage;
