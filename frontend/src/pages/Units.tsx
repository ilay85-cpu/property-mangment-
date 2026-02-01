import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  MenuItem,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  Add,
  Edit,
  FilterList,
  KingBed,
  MeetingRoom,
  Build,
} from '@mui/icons-material';

const statusMap: any = {
  OCCUPIED: {
    label: 'מאוכלס',
    color: 'success',
    icon: <KingBed fontSize="small" />,
  },
  VACANT: {
    label: 'פנוי',
    color: 'info',
    icon: <MeetingRoom fontSize="small" />,
  },
  MAINTENANCE: {
    label: 'בשיפוץ',
    color: 'warning',
    icon: <Build fontSize="small" />,
  },
};

export default function Units() {
  const [filter, setFilter] = useState('ALL');

  return (
    <Box sx={{ p: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          ניהול דירות
        </Typography>
        <Button variant="contained" startIcon={<Add />}>
          דירה חדשה
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#eff6ff' }}>
            <CardContent>
              <Typography color="primary">סה"כ יחידות</Typography>
              <Typography variant="h4" fontWeight="bold">
                165
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#f0fdf4' }}>
            <CardContent>
              <Typography color="success.main">מאוכלס</Typography>
              <Typography variant="h4" fontWeight="bold">
                158
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#fff1f2' }}>
            <CardContent>
              <Typography color="error.main">פנוי/שיפוץ</Typography>
              <Typography variant="h4" fontWeight="bold">
                7
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell>מס' דירה</TableCell>
              <TableCell>נכס</TableCell>
              <TableCell>חדרים</TableCell>
              <TableCell>שכ"ד</TableCell>
              <TableCell>סטטוס</TableCell>
              <TableCell>פעולות</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[101, 102, 201].map((unit) => (
              <TableRow key={unit} hover>
                <TableCell fontWeight="bold">{unit}</TableCell>
                <TableCell>מגדלי הים</TableCell>
                <TableCell>3</TableCell>
                <TableCell>₪5,500</TableCell>
                <TableCell>
                  <Chip label="מאוכלס" color="success" size="small" />
                </TableCell>
                <TableCell>
                  <IconButton size="small">
                    <Edit />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
