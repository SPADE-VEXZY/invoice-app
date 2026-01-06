const notFound = () => {
  return (
    <div className="bg-slate-800 h-screen flex justify-center items-center flex-col">
      <h1 className="text-9xl font-bold text-red-500">404</h1>
      <p className="text-white text-2xl mt-4">Page Not Found</p>
      <p className="text-white text-xl mt-2">
        This page is deleted or does not exist.
      </p>
    </div>
  );
};

export default notFound;
