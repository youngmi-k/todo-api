export default function asyncHandler(handler) {
  const asyncReqHandler = async (req, res) => {
    try {
      await handler(req, res);
    } catch (e) {
      if (e.name === 'ValidationError') {
        res.status(400).json({ message: e.message });
      } else if (e.name === 'CastError') {
        res.status(404).json({ message: 'Cannot find given id' });
      } else {
        res.status(500).json({ message: e.message });
      }
    }
  };

  return asyncReqHandler;
}
