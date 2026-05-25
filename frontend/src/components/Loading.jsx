const Loading = ({ text = "Loading..." }) => {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-6 text-center text-slate-600">
      {text}
    </div>
  );
};

export default Loading;
