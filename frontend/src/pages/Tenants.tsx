import React from 'react';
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
  Avatar,
  Chip,
  IconButton,
} from '@mui/material';
import { Add, Mail, Phone, Visibility } from '@mui/icons-material';

export default function Tenants() {
  return (
    <Box sx={{ p: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          ניהול דיירים
        </Typography>
        <Button variant="contained" color="secondary" startIcon={<Add />}>
          דייר חדש
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell>דייר</TableCell>
              <TableCell>דירה</TableCell>
              <TableCell>טלפון</TableCell>
              <TableCell>סטטוס תשלום</TableCell>
              <TableCell>פעולות</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {['ישראל ישראלי', 'שרה כהן'].map((name, i) => (
              <TableRow key={i} hover>
                <TableCell
                  sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
                >
                  <Avatar sx={{ bgcolor: '#6366f1' }}>{name[0]}</Avatar>
                  {name}
                </TableCell>
                <TableCell>10{i + 1} | מגדלי הים</TableCell>
                <TableCell>050-1234567</TableCell>
                <TableCell>
                  <Chip
                    label="שולם"
                    color="success"
                    variant="outlined"
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <IconButton color="primary" size="small">
                    <Visibility />
                  </IconButton>
                  <IconButton size="small">
                    <Phone />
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
