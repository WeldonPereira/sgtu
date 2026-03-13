const jwt = require("jsonwebtoken");
const User = require("../models/User");

function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

async function register(req, res) {
  try {
    const { name, email, password, city, neighborhood } = req.body;

    if (!name || !email || !password || !city || !neighborhood) {
      return res
        .status(400)
        .json({ message: "Todos os campos são obrigatórios" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "A senha deve ter pelo menos 6 caracteres" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email já cadastrado" });
    }

    const user = await User.create({
      name,
      email,
      password,
      city,
      neighborhood,
    });
    const token = generateToken(user._id);

    return res.status(201).json({
      message: "Usuário cadastrado com sucesso",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        neighborhood: user.neighborhood,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao cadastrar usuário" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email e senha são obrigatórios" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Email ou senha inválidos" });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Email ou senha inválidos" });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      message: "Login realizado com sucesso",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        neighborhood: user.neighborhood,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao realizar login" });
  }
}

async function getMe(req, res) {
  try {
    return res.status(200).json({
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        city: req.user.city,
        neighborhood: req.user.neighborhood,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar usuário" });
  }
}

async function createAdmin(req, res) {
  try {
    const { name, email, password, city, neighborhood, secretKey } = req.body;

    if (secretKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(403).json({ message: "Chave secreta inválida" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email já cadastrado" });
    }

    const user = await User.create({
      name,
      email,
      password,
      city: city || "Prefeitura",
      neighborhood: neighborhood || "Centro",
      role: "admin",
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      message: "Admin criado com sucesso",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao criar admin" });
  }
}

module.exports = { register, login, getMe, createAdmin };
