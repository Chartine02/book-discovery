import { Button as MuiButton } from "@mui/material";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const Button = ({ text, onClick, type = "button" }: ButtonProps) => (
  <MuiButton
    type={type}
        variant="contained"
        sx={{
          backgroundColor: "#000000",
          color: "#FFFFFF",
          borderRadius: "8px",
          px: 3,
          py: 1,
          textTransform: "none",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#1a1a1a",
            boxShadow: "none",
          },
        }}
    onClick={onClick}
  >
    {text}
  </MuiButton>
);

export default Button;
