interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

const InputField = ({ label, error, children }: FieldProps) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-primary">{label}</label>
    {children}
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

export default InputField;
