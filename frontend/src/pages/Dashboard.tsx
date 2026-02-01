import React, { useEffect, useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
  Alert,
} from '@mui/material';
import {
  TrendingUp,
  Home,
  People,
  AttachMoney,
  Warning,
  Build,
} from '@mui/icons-material';

interface DashboardStats {
  totalProperties: number;
  totalUnits: number;
  occupiedUnits: number;
  totalTenants: number;
  monthlyRevenue: number;
  pendingPayments: number;
  overduePayments: number;
  activeServiceRequests: number;
}

interface ExpiringLease {
  id: number;
  tenantName: string;
  unitNumber: string;
  propertyName: string;
  endDate: string;
  daysUntilExpiry: number;
}

interface UpcomingPayment {
  id: number;
  tenantName: string;
  unitNumber: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'overdue';
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [expiringLeases, setExpiringLeases] = useState<ExpiringLease[]>([]);
  const [upcomingPayments, setUpcomingPayments] = useState<UpcomingPayment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard data from API
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // In production, these would be actual API calls
      // const statsResponse = await api.get('/api/dashboard/stats');
      // const leasesResponse = await api.get('/api/leases/expiring?days=60');
      // const paymentsResponse = await api.get('/api/payments/upcoming');

      // Mock data for demonstration
      setStats({
        totalProperties: 8,
        totalUnits: 165,
        occupiedUnits: 158,
        totalTenants: 158,
        monthlyRevenue: 1250000,
        pendingPayments: 15,
        overduePayments: 3,
        activeServiceRequests: 7,
      });

      setExpiringLeases([
        {
          id: 1,
          tenantName: 'דוד כהן',
          unitNumber: 'דירה 12',
          propertyName: 'רחוב הרצל 45',
          endDate: '2026-02-28',
          daysUntilExpiry: 30,
        },
        {
          id: 2,
          tenantName: 'שרה לוי',
          unitNumber: 'דירה 8',
          propertyName: 'שדרות בן גוריון 123',
          endDate: '2026-03-15',
          daysUntilExpiry: 45,
        },
        {
          id: 3,
          tenantName: 'משה אברהם',
          unitNumber: 'דירה 5',
          propertyName: 'רחוב ויצמן 78',
          endDate: '2026-03-31',
          daysUntilExpiry: 61,
        },
      ]);

      setUpcomingPayments([
        {
          id: 1,
          tenantName: 'יוסי מזרחי',
          unitNumber: 'דירה 15',
          amount: 5500,
          dueDate: '2026-02-01',
          status: 'pending',
        },
        {
          id: 2,
          tenantName: 'רחל גולן',
          unitNumber: 'דירה 22',
          amount: 6200,
          dueDate: '2026-01-25',
          status: 'overdue',
        },
        {
          id: 3,
          tenantName: 'אבי שלום',
          unitNumber: 'דירה 7',
          amount: 4800,
          dueDate: '2026-02-01',
          status: 'pending',
        },
      ]);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('he-IL');
  };

  if (loading) {
    return <LinearProgress />;
  }

  if (!stats) {
    return <Alert severity="error">שגיאה בטעינת נתונים</Alert>;
  }

  const occupancyRate = (stats.occupiedUnits / stats.totalUnits) * 100;
  const collectionRate =
    ((stats.totalTenants - stats.overduePayments) / stats.totalTenants) * 100;

  return (
    <Box sx={{ p: 3, direction: 'rtl' }}>
      {/* Header */}
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        לוח בקרה ראשי
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Properties */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Home sx={{ fontSize: 40, color: 'primary.main', ml: 2 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalProperties}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    נכסים
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Occupancy Rate */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <People sx={{ fontSize: 40, color: 'success.main', ml: 2 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {occupancyRate.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    תפוסה ({stats.occupiedUnits}/{stats.totalUnits})
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Monthly Revenue */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AttachMoney sx={{ fontSize: 40, color: 'info.main', ml: 2 }} />
                <Box>
                  <Typography variant="h5" component="div">
                    {formatCurrency(stats.monthlyRevenue)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    הכנסות חודשיות
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Overdue Payments */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Warning sx={{ fontSize: 40, color: 'error.main', ml: 2 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.overduePayments}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    תשלומים באיחור
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Secondary Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                אחוז גבייה
              </Typography>
              <Box sx={{ mb: 1 }}>
                <Typography variant="h4" color="success.main">
                  {collectionRate.toFixed(1)}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={collectionRate}
                sx={{ height: 10, borderRadius: 5 }}
                color="success"
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                {stats.totalTenants - stats.overduePayments} מתוך {stats.totalTenants} דיירים
                שילמו בזמן
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Build sx={{ fontSize: 30, color: 'warning.main', ml: 1 }} />
                <Typography variant="h6">קריאות שירות פעילות</Typography>
              </Box>
              <Typography variant="h3" color="warning.main">
                {stats.activeServiceRequests}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ממתינות לטיפול
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Expiring Leases Table */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
            <Warning sx={{ verticalAlign: 'middle', ml: 1, color: 'warning.main' }} />
            חוזים שמסתיימים בקרוב (60 יום)
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="right">דייר</TableCell>
                  <TableCell align="right">דירה</TableCell>
                  <TableCell align="right">נכס</TableCell>
                  <TableCell align="right">תאריך סיום</TableCell>
                  <TableCell align="right">ימים נותרו</TableCell>
                  <TableCell align="right">סטטוס</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {expiringLeases.map((lease) => (
                  <TableRow key={lease.id} hover>
                    <TableCell align="right">{lease.tenantName}</TableCell>
                    <TableCell align="right">{lease.unitNumber}</TableCell>
                    <TableCell align="right">{lease.propertyName}</TableCell>
                    <TableCell align="right">{formatDate(lease.endDate)}</TableCell>
                    <TableCell align="right">{lease.daysUntilExpiry} ימים</TableCell>
                    <TableCell align="right">
                      <Chip
                        label={
                          lease.daysUntilExpiry <= 30
                            ? 'דחוף'
                            : lease.daysUntilExpiry <= 45
                            ? 'בקרוב'
                            : 'לתשומת לב'
                        }
                        color={
                          lease.daysUntilExpiry <= 30
                            ? 'error'
                            : lease.daysUntilExpiry <= 45
                            ? 'warning'
                            : 'info'
                        }
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Upcoming Payments Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
            <AttachMoney sx={{ verticalAlign: 'middle', ml: 1, color: 'info.main' }} />
            תשלומים קרובים ובאיחור
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="right">דייר</TableCell>
                  <TableCell align="right">דירה</TableCell>
                  <TableCell align="right">סכום</TableCell>
                  <TableCell align="right">תאריך לתשלום</TableCell>
                  <TableCell align="right">סטטוס</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {upcomingPayments.map((payment) => (
                  <TableRow
                    key={payment.id}
                    hover
                    sx={{
                      backgroundColor:
                        payment.status === 'overdue' ? 'error.light' : 'inherit',
                    }}
                  >
                    <TableCell align="right">{payment.tenantName}</TableCell>
                    <TableCell align="right">{payment.unitNumber}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                      {formatCurrency(payment.amount)}
                    </TableCell>
                    <TableCell align="right">{formatDate(payment.dueDate)}</TableCell>
                    <TableCell align="right">
                      <Chip
                        label={payment.status === 'overdue' ? 'באיחור' : 'ממתין'}
                        color={payment.status === 'overdue' ? 'error' : 'default'}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AdminDashboard;
