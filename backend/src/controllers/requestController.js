const Request = require("../models/Request");

async function createRequest(req, res) {
  try {
    const { name, rg, city, neighborhood, university, shift } = req.body;

    if (!name || !rg || !city || !neighborhood || !university || !shift) {
      return res
        .status(400)
        .json({ message: "Todos os campos são obrigatórios" });
    }

    if (
      !req.files ||
      !req.files.enrollmentProof ||
      !req.files.identityDocument ||
      !req.files.voterTitle ||
      !req.files.photo
    ) {
      return res
        .status(400)
        .json({ message: "Todos os documentos são obrigatórios" });
    }

    const currentYear = new Date().getFullYear();

    const existingRequest = await Request.findOne({
      userId: req.user._id,
      year: currentYear,
    });

    if (existingRequest) {
      return res
        .status(400)
        .json({ message: "Você já possui uma solicitação para este ano" });
    }

    const request = await Request.create({
      userId: req.user._id,
      name,
      rg,
      city,
      neighborhood,
      university,
      shift,
      enrollmentProof: req.files.enrollmentProof[0].filename,
      identityDocument: req.files.identityDocument[0].filename,
      voterTitle: req.files.voterTitle[0].filename,
      photo: req.files.photo[0].filename,
      year: currentYear,
    });

    return res.status(201).json({
      message: "Solicitação enviada com sucesso",
      request,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao criar solicitação" });
  }
}

async function getMyRequest(req, res) {
  try {
    const currentYear = new Date().getFullYear();

    const request = await Request.findOne({
      userId: req.user._id,
      year: currentYear,
    });

    if (!request) {
      return res
        .status(404)
        .json({ message: "Nenhuma solicitação encontrada" });
    }

    return res.status(200).json(request);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar solicitação" });
  }
}

module.exports = { createRequest, getMyRequest };
