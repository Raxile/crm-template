import Link from 'next/link';
import { Box } from '@mui/material';

const demoLinks = [
  { href: '/demo/input', label: 'Input' },
  { href: '/demo/checkbox', label: 'Checkbox' },
  { href: '/demo/radio', label: 'Radio' },
  { href: '/demo/select', label: 'Select' },
  { href: '/demo/file-upload', label: 'File Upload' },
  { href: '/demo/modal', label: 'Modal' },
];

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        p: 2,
        flexWrap: 'wrap',
        alignItems: 'center',
        borderBottom: '1px solid',
        borderColor: 'divider',
        mb: 2,
      }}
    >
      {demoLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          style={{ textDecoration: 'none', color: 'inherit', fontWeight: 500 }}
        >
          {label}
        </Link>
      ))}
      <Box sx={{ width: '100%', mt: 1 }}>{children}</Box>
    </Box>
  );
}
