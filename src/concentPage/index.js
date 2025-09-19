// ConsentPage.tsx
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Paper,
} from "@mui/material";
import { useEffect, useState } from "react";

export default function ConsentPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const consent = Cookies.get("user_consent");
    if (consent) {
      navigate("/home");
    }
  }, [navigate]);

  const handleAgree = () => {
    Cookies.set("user_consent", "true", { expires: 365 });
    setOpen(false);
    navigate("/home");
  };

  return (
    <Dialog open={open} maxWidth="md" fullWidth>
      <DialogTitle sx={{ textAlign: "center", fontWeight: "bold", fontSize: "1.5rem" }}>
        Terms & Conditions / NDA
      </DialogTitle>
      <DialogContent>
        <Paper
          elevation={2}
          sx={{
            p: 3,
            maxHeight: "60vh",
            overflowY: "auto",
            mb: 3,
            borderRadius: 2,
          }}
        >
          <Typography gutterBottom>
            Welcome to our platform. Please carefully read the following terms.
            By clicking <b>“I Agree”</b>, you confirm that you understand and
            accept these conditions.
          </Typography>

          <Typography variant="h6" gutterBottom>
            1. Confidentiality & Non-Disclosure
          </Typography>
          <Typography component="ul" sx={{ pl: 3, mb: 2 }}>
            <li>
              You agree not to share, distribute, or disclose any part of the
              content, features, or ideas.
            </li>
            <li>
              You shall not present, promote, or claim the ideas, concepts, or
              materials as your own.
            </li>
            <li>Unauthorized use or redistribution is strictly prohibited.</li>
          </Typography>

          <Typography variant="h6" gutterBottom>
            2. Usage Restrictions
          </Typography>
          <Typography component="ul" sx={{ pl: 3, mb: 2 }}>
            <li>Content is for personal and approved use only.</li>
            <li>
              No commercial use, academic submissions, or third-party projects
              allowed without permission.
            </li>
            <li>Reverse-engineering or replication is prohibited.</li>
          </Typography>

          <Typography variant="h6" gutterBottom>
            3. Intellectual Property
          </Typography>
          <Typography gutterBottom>
            All materials remain the exclusive property of this platform. No
            part may be patented, published, or reused without explicit
            authorization.
          </Typography>

          <Typography variant="h6" gutterBottom>
            4. Legal Consequences
          </Typography>
          <Typography gutterBottom>
            Violations may result in immediate access termination and possible
            legal action for breach of confidentiality.
          </Typography>

          <Typography variant="h6" gutterBottom>
            5. Acknowledgement
          </Typography>
          <Typography>
            By proceeding, you confirm that you understand and accept all terms,
            and agree to comply fully.
          </Typography>
        </Paper>

        <Box textAlign="center">
          <Button
            variant="contained"
            color="primary"
            onClick={handleAgree}
            sx={{ px: 6, py: 1.5, borderRadius: 3, fontWeight: "bold" }}
          >
            I Agree
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
