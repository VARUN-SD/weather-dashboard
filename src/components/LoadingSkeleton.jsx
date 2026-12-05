
const LoadingSkeleton = () => {
  return (
    <div className="container my-4">
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="placeholder-glow text-center">
            <span className="placeholder col-5 mb-3"></span>

            <div>
              <span className="placeholder col-3 py-4"></span>
            </div>

            <span className="placeholder col-4"></span>
          </div>

          <hr />

          <div className="row g-3">
            {[1, 2, 3].map((item) => (
              <div className="col-6 col-md-4" key={item}>
                <div className="bg-light rounded-3 p-4">
                  <div className="placeholder-glow text-center">
                    <span className="placeholder col-6 mb-3"></span>
                    <span className="placeholder col-8"></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
