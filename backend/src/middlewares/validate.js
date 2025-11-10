/**
 * Generic request body validator middleware using Joi.
 * Usage: router.post('/x', validate(schema), handler)
 */
export default function validate(schema) {
  return (req, res, next) => {
    const options = { abortEarly: false, stripUnknown: true };
    const { error, value } = schema.validate(req.body, options);
    if (error) {
      const message = error.details.map((d) => d.message).join(', ');
      return res.status(400).json({ message });
    }
    // replace body with the sanitized value
    req.body = value;
    next();
  };
}
