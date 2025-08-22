exports.getProfile = (req, res) => {
    const { id, email } = req.user;
    res.json({ id, email });
  };
    