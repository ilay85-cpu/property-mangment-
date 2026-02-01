import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { TrendingUp, WarningAmber, CheckCircle } from '@mui/icons-material';

export default function Payments() {
  return (
    <Box sx={{ p: 1 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        ניהול כספים וגבייה
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderLeft: '6px solid #22c55e' }}>
            <CardContent>
              <Typography color="textSecondary">נגבה החודש</Typography>
              <Typography variant="h4">₪1,150,000</Typography>
              <LinearProgress
                variant="determinate"
                value={95}
                sx={{ mt: 2, height: 8, borderRadius: 5 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderLeft: '6px solid #ef4444' }}>
            <CardContent>
              <Typography color="textSecondary">באיחור</Typography>
              <Typography variant="h4" color="error">
                ₪45,200
              </Typography>
              <Typography variant="caption">3 דיירים בפיגור</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell>דייר</TableCell>
              <TableCell>סכום</TableCell>
              <TableCell>תאריך</TableCell>
              <TableCell>סטטוס</TableCell>
              <TableCell>אמצעי תשלום</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>משפחת לוי</TableCell>
              <TableCell>₪6,200</TableCell>
              <TableCell>01/02/2024</TableCell>
              <TableCell>
                <Chip label="שולם" color="success" size="small" />
              </TableCell>
              <TableCell>העברה בנקאית</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
