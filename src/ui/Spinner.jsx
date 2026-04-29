const Spinner = () => {
  return (
    <div className="container d-flex justify-content-center">
      <button className="btn btn-primary" type="button" disabled>
        <span
          className="spinner-grow spinner-grow-sm"
          aria-hidden="true"
        ></span>
        <span className="visually-hidden" role="status">
          Loading...
        </span>
      </button>
    </div>
  );
};

export default Spinner;
