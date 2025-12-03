const Accordion = ({ question, answer, isActive, onShow }) => {
  return (
    <div className="border border-gray-700 rounded-lg p-4 bg-gray-900 text-white">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onShow}
      >
        <h1 className="text-lg font-semibold">{question}</h1>

        <span
          className={`transform transition-transform duration-200 ${
            isActive ? "rotate-180" : "rotate-0"
          }`}
        >
          ▼
        </span>
      </div>

      {isActive && <p className="mt-3 text-gray-300">{answer}</p>}
    </div>
  );
};

export default Accordion;
