import User from "../models/User.js";

// CREATE SKILL
export const addSkill = async (req, res) => {
  try {
    const { name, category, level, progress } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Skill name is required"
      });
    }

    const user = await User.findById(req.user._id);

    // Prevent duplicate skills
    const exists = user.skills.some(
      (skill) => skill.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (exists) {
      return res.status(409).json({
        message: "This skill already exists"
      });
    }

    user.skills.push({
      name: name.trim(),
      category: category || "Technical",
      level: level || "Beginner",
      progress: progress ?? 0
    });

    await user.save();

    res.status(201).json({
      message: "Skill added successfully",
      skills: user.skills
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add skill",
      error: error.message
    });
  }
};

// GET ALL SKILLS
export const getSkills = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("skills");

    res.status(200).json({
      message: "Skills fetched successfully",
      skills: user.skills
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch skills",
      error: error.message
    });
  }
};

// UPDATE SKILL
export const updateSkill = async (req, res) => {
  try {
    const { skillId } = req.params;
    const { name, category, level, progress } = req.body;

    const user = await User.findById(req.user._id);

    const skill = user.skills.id(skillId);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found"
      });
    }

    if (name !== undefined) skill.name = name.trim();
    if (category !== undefined) skill.category = category;
    if (level !== undefined) skill.level = level;
    if (progress !== undefined) skill.progress = progress;

    await user.save();

    res.status(200).json({
      message: "Skill updated successfully",
      skills: user.skills
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update skill",
      error: error.message
    });
  }
};

// DELETE SKILL
export const deleteSkill = async (req, res) => {
  try {
    const { skillId } = req.params;

    const user = await User.findById(req.user._id);

    const skill = user.skills.id(skillId);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found"
      });
    }

    skill.deleteOne();

    await user.save();

    res.status(200).json({
      message: "Skill deleted successfully",
      skills: user.skills
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete skill",
      error: error.message
    });
  }
};