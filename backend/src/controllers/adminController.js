const Request = require("../models/Request");
const User = require("../models/User");

async function getDashboardStats(req, res) {
  try {
    const total = await Request.countDocuments();
    const pendente = await Request.countDocuments({ status: "pendente" });
    const aprovado = await Request.countDocuments({ status: "aprovado" });
    const recusado = await Request.countDocuments({ status: "recusado" });

    return res.status(200).json({ total, pendente, aprovado, recusado });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar estatísticas" });
  }
}

async function getAllRequests(req, res) {
  try {
    const requests = await Request.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(requests);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar solicitações" });
  }
}

async function getRequestById(req, res) {
  try {
    const request = await Request.findById(req.params.id).populate(
      "userId",
      "name email city neighborhood",
    );

    if (!request) {
      return res.status(404).json({ message: "Solicitação não encontrada" });
    }

    return res.status(200).json(request);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar solicitação" });
  }
}

async function approveRequest(req, res) {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Solicitação não encontrada" });
    }

    if (request.status !== "pendente") {
      return res.status(400).json({ message: "Solicitação já foi processada" });
    }

    request.status = "aprovado";
    request.rejectionReason = null;
    await request.save();

    return res.status(200).json({
      message: "Solicitação aprovada com sucesso",
      request,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao aprovar solicitação" });
  }
}

async function rejectRequest(req, res) {
  try {
    const { reason } = req.body;

    if (!reason || reason.trim() === "") {
      return res
        .status(400)
        .json({ message: "Motivo da recusa é obrigatório" });
    }

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Solicitação não encontrada" });
    }

    if (request.status !== "pendente") {
      return res.status(400).json({ message: "Solicitação já foi processada" });
    }

    request.status = "recusado";
    request.rejectionReason = reason.trim();
    await request.save();

    return res.status(200).json({
      message: "Solicitação recusada",
      request,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao recusar solicitação" });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await User.find({ role: "student" }).sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar usuários" });
  }
}

module.exports = {
  getDashboardStats,
  getAllRequests,
  getRequestById,
  approveRequest,
  rejectRequest,
  getAllUsers,
};
