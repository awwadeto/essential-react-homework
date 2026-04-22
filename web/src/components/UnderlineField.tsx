import { useField, type FieldHookConfig } from 'formik';
import Box from '@mui/material/Box';

const labelRest = '#757575';
const errorColor = '#a52a2a';

export type UnderlineFieldProps = FieldHookConfig<string> & {
  label: string;
  disabled?: boolean;
  placeholder?: string;
};

export default function UnderlineField({
  label,
  disabled,
  placeholder,
  ...props
}: UnderlineFieldProps) {
  const [field, meta] = useField(props);
  const showError = Boolean(meta.touched && meta.error);

  return (
    <Box sx={{ mb: 3 }}>
      <Box
        component="label"
        htmlFor={field.name}
        sx={{
          display: 'block',
          fontSize: 14,
          color: showError ? errorColor : labelRest,
          mb: 0.5,
        }}
      >
        {label}
      </Box>
      <Box
        component="input"
        id={field.name}
        {...field}
        disabled={disabled}
        placeholder={placeholder}
        sx={{
          display: 'block',
          width: '100%',
          boxSizing: 'border-box',
          border: 'none',
          borderBottom: '1px solid',
          borderColor: showError ? errorColor : '#bdbdbd',
          borderRadius: 0,
          py: 0.75,
          px: 0,
          fontSize: 16,
          fontFamily: 'inherit',
          outline: 'none',
          bgcolor: 'transparent',
          '&:focus': {
            borderColor: showError ? errorColor : '#616161',
          },
        }}
      />
      {showError && (
        <Box sx={{ mt: 0.5, fontSize: 13, color: errorColor }} role="alert">
          {meta.error}
        </Box>
      )}
    </Box>
  );
}
