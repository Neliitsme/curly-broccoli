import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Button,
  Divider,
  Box,
  Grid,
} from '@mui/material'
import { getOrder } from '../api/ordersApi'
import type { Order } from '../types/order'

function Field({ label, value }: { label: string; value: string | number }) {
  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body1">{value}</Typography>
    </Grid>
  )
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    getOrder(id)
      .then(setOrder)
      .catch(() => setError('Заказ не найден.'))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Button onClick={() => navigate('/orders')} sx={{ mb: 2 }}>
        &larr; Назад к списку
      </Button>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {order && (
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            Заказ #{order.id}
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={2}>
            <Field label="Город отправителя" value={order.senderCity} />
            <Field label="Адрес отправителя" value={order.senderAddress} />
            <Field label="Город получателя" value={order.recipientCity} />
            <Field label="Адрес получателя" value={order.recipientAddress} />
            <Field label="Вес груза (кг)" value={order.cargoWeight} />
            <Field
              label="Дата забора груза"
              value={new Date(order.pickupDate).toLocaleString('ru-RU')}
            />
          </Grid>
        </Paper>
      )}
      <Box />
    </Container>
  )
}
