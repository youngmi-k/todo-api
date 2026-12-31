import express from 'express';
import Task from '../models/Task.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const sort = req.query.sort;
    const count = Number(req.query.count) || 0;

    const sortOption = { createdAt: sort === 'oldest' ? 'asc' : 'desc' };
    const tasks = await Task.find().sort(sortOption).limit(count);

    res.send(tasks);
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (task) {
      res.send(task);
    } else {
      res.status(404).send({ message: 'Cannot find given id.' });
    }
  }),
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const newTask = await Task.create(req.body);
    res.status(201).json(newTask);
  }),
);

router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (task) {
    Object.keys(req.body).forEach((key) => {
      task[key] = req.body[key];
    });
    await task.save();
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const task = await Task.findByIdAndDelete(id);
  if (task) {
    res.status(204).send();
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

export default router;
