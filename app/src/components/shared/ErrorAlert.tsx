import { Alert } from '@mui/material';

interface ErrorAlertProps {
  message: string;
}

export function ErrorAlert({ message }: ErrorAlertProps) {
  return <Alert severity="error">{message}</Alert>;
}
