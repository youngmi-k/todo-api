import express from 'express';
import Subscription from '../models/Subscription.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { sort } = req.query;

    const sortOption =
      sort === 'price' ? { price: 'desc' } : { createdAt: 'desc' };
    const subscriptions = await Subscription.find().sort(sortOption);

    res.send(subscriptions);
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const subscription = await Subscription.findById(id);

    if (!subscription) {
      res.status(404).json({ message: 'Cannot find given id' });
      return;
    }

    res.json(subscription);
  }),
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const newSub = await Subscription.create(req.body);
    res.status(201).json(newSub);
  }),
);

router.patch(
  '/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    // const subscription = await Subscription.findByIdAndUpdate(id, req.body, {
    //   new: true,
    //   runValidators: true,
    // });

    // if (!subscription) {
    //   res.status(404).json({ message: 'Cannot find given id' });
    //   return;
    // }
    //  res.json(subscription);
    const subscription = await Subscription.findById(id);
    if (subscription) {
      Object.keys(req.body).forEach((key) => {
        subscription[key] = req.body[key];
      });
      await subscription.save();
      res.json(subscription);
    } else {
      res.status(404).json({ message: 'Cannot find given id' });
    }
  }),
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const subscription = await Subscription.findByIdAndDelete(id);
    if (!subscription) {
      res.status(404).json({ message: 'Cannot find given id' });
      return;
    }
    res.status(204).send();
  }),
);

export default router;
