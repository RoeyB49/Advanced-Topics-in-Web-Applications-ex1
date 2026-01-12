class BaseController {
  constructor(dataModel) {
    this.model = dataModel;
  }

  async get(req, res) {
    const filter = req.query;
    try {
      if (filter && Object.keys(filter).length > 0) {
        const data = await this.model.find(filter);
        res.json(data);
      } else {
        const data = await this.model.find();
        res.json(data);
      }
    } catch (error) {
      res.status(500).json({ error: error.message || 'An unknown error occurred' });
    }
  }

  async getById(req, res) {
    const id = req.params.id;
    try {
      const data = await this.model.findById(id);
      if (!data) {
        return res.status(404).json({ error: "Data not found" });
      } else {
        res.json(data);
      }
    } catch (error) {
      res.status(500).json({ error: error.message || 'An unknown error occurred' });
    }
  }

  async post(req, res) {
    const obj = req.body;
    try {
      const response = await this.model.create(obj);
      res.status(201).json(response);
    } catch (error) {
      res.status(500).json({ error: error.message || 'An unknown error occurred' });
    }
  }

  async del(req, res) {
    const id = req.params.id;
    try {
      const response = await this.model.findByIdAndDelete(id);
      if (!response) {
        return res.status(404).json({ error: "Data not found" });
      }
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message || 'An unknown error occurred' });
    }
  }

  async put(req, res) {
    const id = req.params.id;
    const obj = req.body;
    try {
      const response = await this.model.findByIdAndUpdate(id, obj, { new: true });
      if (!response) {
        return res.status(404).json({ error: "Data not found" });
      }
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message || 'An unknown error occurred' });
    }
  }
}

module.exports = BaseController;
