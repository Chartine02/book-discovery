import { Link } from "react-router-dom";
import Header from "../components/Header";
import Button from "../components/ui/Button";


interface AuthLayoutProps {
  title: string;
  submitLabel: string;
  onSubmit: (e: React.FormEvent) => void;
  linkTo: string;
  linkLabel: string;
  children: React.ReactNode;
}

const AuthLayout = ({
  title,
  submitLabel,
  onSubmit,
  linkTo,
  linkLabel,
  children,
}: AuthLayoutProps) => (
  <div>
    <Header />
    <hr className="w-full mt-4 h-0.5 border-tertiary" />
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-secondary mb-6">{title}</h1>
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
        {children}
        <Button type="submit" text={submitLabel} />
      </form>
      <p className="mt-4 text-sm text-tertiary">
        <Link to={linkTo} className="text-blue hover:underline">
          {linkLabel}
        </Link>
      </p>
    </div>
  </div>
);

export default AuthLayout;
