const FormInput = ({ register, name, error, type = "text", placeholder }) => (
  <div className="form-group">
    <input
      {...register(name)}
      type={type}
      placeholder={placeholder}
      className={error ? "input-error" : ""}
    />
    {error && <p className="error">{error.message}</p>}
  </div>
);

export default FormInput;
