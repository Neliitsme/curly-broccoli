import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, CssBaseline } from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import 'dayjs/locale/ru'
import CreateOrderPage from './pages/CreateOrderPage'
import OrderListPage from './pages/OrderListPage'
import OrderDetailPage from './pages/OrderDetailPage'

function NavBar() {
  const navigate = useNavigate()
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={() => navigate('/orders')}
        >
          Заказы
        </Typography>
        <Button color="inherit" onClick={() => navigate('/orders')}>
          Список
        </Button>
        <Button color="inherit" onClick={() => navigate('/orders/new')}>
          Новый заказ
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
        <CssBaseline />
        <NavBar />
        <Routes>
          <Route path="/" element={<Navigate to="/orders" replace />} />
          <Route path="/orders" element={<OrderListPage />} />
          <Route path="/orders/new" element={<CreateOrderPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
        </Routes>
      </LocalizationProvider>
    </BrowserRouter>
  )
}
