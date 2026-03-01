import { Button as MuiButton } from "@mui/material";

const STYLES = {
  default: { bg: "#000000", hover: "#1a1a1a" },
  danger:  { bg: "#dc2626", hover: "#b91c1c" },
};

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: keyof typeof STYLES;
}

const Button = ({ text, onClick, type = "button", variant = "default" }: ButtonProps) => (
  <MuiButton
    type={type}
    variant="contained"
    sx={{
      backgroundColor: STYLES[variant].bg,
      color: "#FFFFFF",
      borderRadius: "8px",
      px: 3,
      py: 1,
      textTransform: "none",
      boxShadow: "none",
      "&:hover": {
        backgroundColor: STYLES[variant].hover,
        boxShadow: "none",
      },
    }}
    onClick={onClick}
  >
    {text}
  </MuiButton>
);

export default Button;
