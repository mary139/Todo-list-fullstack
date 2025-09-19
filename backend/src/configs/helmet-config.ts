import helmet from 'helmet';

export function helmetConfig() {
  if (process.env.NODE_ENV === 'production') {
    // for production
    return helmet();
  } else {
    // for development
    return helmet({
      hsts: false, // Strict-Transport-Security disabled
    });
  }
}
