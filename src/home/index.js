import BusinessIcon from '@mui/icons-material/Business';
import ChecklistIcon from '@mui/icons-material/Checklist';
import { Box, FormGroup } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Link } from 'react-router-dom';
import './home.css';
import { useAppTheme } from '../theme/themeContext';
import ConsentPopup from './concentPopup';
const Home = () => {
  const { crossPlatform, toggleCrossPlatform } =
    useAppTheme();
  return (
    <div className="App">
      <ConsentPopup />
      <div className="MainTitle">
        Behaviour-Driven Adaptive User Interfaces:
        <br /> Leveraging Cross-Application Experience for Real-Time UX
        Personalization
      </div>

      <div className="boxContainer">
        <Link to="/page1" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="appBox">
            <BusinessIcon />
            Sales Dashboard
          </div>
        </Link>

        <Link to="/page2" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="appBox">
            <ChecklistIcon />
            Task Manager
          </div>
        </Link>
      </div>

      <Box className="checkboxContainer">
        <FormGroup sx={{ gap: 1 }}>
          <FormControlLabel
            control={
              <Checkbox
                sx={{
                  color: 'white',
                  '&.Mui-checked': { color: 'white' },
                }}
                checked={crossPlatform}
                onChange={toggleCrossPlatform}
              />
            }
            label="Cross-platform"
          />
          <Link style={{color:'white'}} target='_blank' to='https://forms.gle/C4pwVKyKN6PjsZdN7'>Feedback Survey</Link>
        </FormGroup>
      </Box>
    </div>
  );
};

export default Home;
