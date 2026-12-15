import { Button } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';

export default function LoggedOut({ onLogin }) {
  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-logo">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="logo" />
          <b>รพ.ธารใจ</b>
        </div>
        <div className="login-box-body">
          <p>คุณได้ออกจากระบบเรียบร้อยแล้ว</p>
          <Button fullWidth variant="contained" startIcon={<LoginIcon />} onClick={onLogin}>
            เข้าสู่ระบบอีกครั้ง
          </Button>
        </div>
      </div>
    </div>
  );
}
