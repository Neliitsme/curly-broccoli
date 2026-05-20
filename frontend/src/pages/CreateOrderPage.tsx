import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  Alert,
} from '@mui/material'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'
import type { Dayjs } from 'dayjs'
import { createOrder } from '../api/ordersApi'
import * as React from 'react'

const emptyForm = {
  senderCity: '',
  senderAddress: '',
  recipientCity: '',
  recipientAddress: '',
  cargoWeight: '',
}

type FormFields = typeof emptyForm
type FieldErrors = Record<keyof FormFields, string>

const noErrors: FieldErrors = {
  senderCity: '',
  senderAddress: '',
  recipientCity: '',
  recipientAddress: '',
  cargoWeight: '',
}

function validateFields(form: FormFields): { errors: FieldErrors; isValid: boolean } {
  const errors = { ...noErrors }
  if (!form.senderCity.trim()) errors.senderCity = 'Укажите город отправителя'
  if (!form.senderAddress.trim()) errors.senderAddress = 'Укажите адрес отправителя'
  if (!form.recipientCity.trim()) errors.recipientCity = 'Укажите город получателя'
  if (!form.recipientAddress.trim()) errors.recipientAddress = 'Укажите адрес получателя'
  if (!form.cargoWeight || parseFloat(form.cargoWeight) <= 0)
    errors.cargoWeight = 'Укажите вес груза (больше 0)'
  const isValid = Object.values(errors).every((e) => e === '')
  return { errors, isValid }
}

export default function CreateOrderPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<FieldErrors>(noErrors)
  const [pickupDate, setPickupDate] = useState<Dayjs | null>(null)
  const [pickupDateError, setPickupDateError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { errors: fieldErrors, isValid } = validateFields(form)
    const dateValid = pickupDate !== null && pickupDate.isValid()
    if (!dateValid) setPickupDateError('Укажите дату забора груза')
    setErrors(fieldErrors)
    if (!isValid || !dateValid) return

    setLoading(true)
    setSubmitError(null)
    try {
      await createOrder({
        ...form,
        cargoWeight: parseFloat(form.cargoWeight),
        pickupDate: pickupDate.toISOString(),
      })
      navigate('/orders')
    } catch {
      setSubmitError('Не удалось создать заказ. Проверьте данные и попробуйте снова.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Новый заказ
        </Typography>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Город отправителя"
            name="senderCity"
            value={form.senderCity}
            onChange={handleChange}
            error={!!errors.senderCity}
            helperText={errors.senderCity}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Адрес отправителя"
            name="senderAddress"
            value={form.senderAddress}
            onChange={handleChange}
            error={!!errors.senderAddress}
            helperText={errors.senderAddress}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Город получателя"
            name="recipientCity"
            value={form.recipientCity}
            onChange={handleChange}
            error={!!errors.recipientCity}
            helperText={errors.recipientCity}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Адрес получателя"
            name="recipientAddress"
            value={form.recipientAddress}
            onChange={handleChange}
            error={!!errors.recipientAddress}
            helperText={errors.recipientAddress}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Вес груза (кг)"
            name="cargoWeight"
            type="number"
            slotProps={{
              inputLabel: { shrink: true },
              input: { inputProps: { min: 0.01, step: 0.01 } },
            }}
            value={form.cargoWeight}
            onChange={handleChange}
            error={!!errors.cargoWeight}
            helperText={errors.cargoWeight}
          />
          <DateTimePicker
            label="Дата забора груза"
            value={pickupDate}
            onChange={(val) => {
              setPickupDate(val)
              setPickupDateError('')
            }}
            slotProps={{
              textField: {
                error: !!pickupDateError,
                helperText: pickupDateError,
              },
            }}
          />
          <Button type="submit" variant="contained" disabled={loading} sx={{ mt: 1 }}>
            {loading ? <CircularProgress size={24} /> : 'Создать заказ'}
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}
