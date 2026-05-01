const Feedback = require("../models/Feedback");
const nodemailer = require("nodemailer");
const { sendMailer } = require("../utils/mail");

// Create Feedback
exports.createFeedback = async (req, res) => {
  try {
    const { user, author, text, rating } = req.body;

    console.log(req.body);

    // Validation (optional but recommended)
    if (!user || !author || !text) {
      return res
        .status(400)
        .json({ message: "User, author, and text are required." });
    }

    const feedback = new Feedback({
      user,
      author,
      text,
      rating,
    });

    const savedFeedback = await feedback.save();

    if (user.email) {
      await sendMailer({
        to: user.email,
        subject: "Welcome to Umair Abaya 🎉",
        HtmlMessage: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6">
                <h2>Hello ${user.contactName || user.firmName},</h2>
                <p>
                  Congratulations! 🎉 <br/>
                  Your account has been <strong>Created</strong>.
                </p>
                <p>
                  You can now log in and access your account.
                </p>
                <br/>
                <p>
                  Regards,<br/>
                  <strong>Team Burkha</strong>
                </p>
              </div>
            `,
      });
    }

    res.status(201).json({
      success: true,
      message: "Feedback created successfully.",
      data: savedFeedback,
    });
  } catch (error) {
    console.error("Error creating feedback:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not create feedback.",
    });
  }
};




exports.toggleFeedbackVisibility = async (req, res) => {
  try {
    const fb = await Feedback.findById(req.params.id);

    // console.log(fb, "fghjk");
    if (!fb)
      return res
        .status(404)
        .json({ success: false, message: "Feedback not found" });

    const findFeedBack = (fb.feedbackVisibility =
      fb?.feedbackVisibility == "hidden" ? "visible" : "hidden");
    await fb.save();

    res.json({ success: true, data: findFeedBack });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.getAllFeedbacks = async (req, res) => {
  try {
    console.log("dfghjkluiuytredtfgh");

    // Fetch only feedbacks with visibility = true
    const feedbacks = await Feedback.find({})
      .populate({
        path: "user",
        select: "firmName email mobile1 address", // select specific user fields
      })
      .sort({ createdAt: -1 });

    console.log(feedbacks, "feed back");

    if (!feedbacks || feedbacks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No visible feedbacks found.",
      });
    }

    // Group feedbacks by user
    const groupedFeedbacks = feedbacks.reduce((acc, fb) => {
      const userId = fb.user?._id?.toString();
      if (!userId) return acc;

      if (!acc[userId]) {
        acc[userId] = {
          user: fb.user,
          feedbacks: [],
        };
      }

      acc[userId].feedbacks.push({
        _id: fb._id,
        text: fb.text,
        rating: fb.rating,
        feedbackVisibility: fb.feedbackVisibility,
        createdAt: fb.createdAt,
      });

      return acc;
    }, {});

    res.status(200).json({
      success: true,
      totalUsers: Object.keys(groupedFeedbacks).length,
      data: Object.values(groupedFeedbacks),
    });
  } catch (error) {
    console.error("❌ Error fetching feedbacks:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not fetch feedbacks.",
    });
  }
};

// ✅ GET Feedback by ID
exports.getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id).populate(
      "user",
      "firmName email mobile1"
    );

    if (!feedback) {
      return res
        .status(404)
        .json({ success: false, message: "Feedback not found." });
    }

    res.status(200).json({
      success: true,
      data: feedback,
    });
  } catch (error) {
    console.error("❌ Error fetching feedback by ID:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not fetch feedback.",
    });
  }
};

// ✅ UPDATE Feedback
exports.updateFeedback = async (req, res) => {
  try {
    const { text, rating } = req.body;

    const updatedFeedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { text, rating },
      { new: true, runValidators: true }
    );

    if (!updatedFeedback) {
      return res
        .status(404)
        .json({ success: false, message: "Feedback not found." });
    }

    res.status(200).json({
      success: true,
      message: "Feedback updated successfully.",
      data: updatedFeedback,
    });
  } catch (error) {
    console.error("❌ Error updating feedback:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not update feedback.",
    });
  }
};

// ✅ DELETE Feedback
exports.deleteFeedback = async (req, res) => {
  try {
    const deletedFeedback = await Feedback.findByIdAndDelete(req.params.id);

    if (!deletedFeedback) {
      return res
        .status(404)
        .json({ success: false, message: "Feedback not found." });
    }

    res.status(200).json({
      success: true,
      message: "Feedback deleted successfully.",
    });
  } catch (error) {
    console.error("❌ Error deleting feedback:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not delete feedback.",
    });
  }
};

// ✅ Toggle feedback visibility (show/hide) - Consistent with product pattern
// ✅ Get feedbacks by user ID
exports.getFeedbacksByUserId = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ user: req.params.userId })
      .populate("user", "firmName email mobile1")
      .sort({ createdAt: -1 });

    if (!feedbacks || feedbacks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No feedbacks found for this user.",
      });
    }

    res.status(200).json({
      success: true,
      data: feedbacks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};


// ✅ Toggle visibility by user ID
// ✅ Toggle visibility by user ID
exports.toggleVisibilityByUserId = async (req, res) => {
  const { visible, id } = req.body;

  const { userId } = req.params;

  try {
    const feedBackUpdate = await Feedback.findByIdAndUpdate(
      userId, // ID from route like /feedback/:id
      { feedbackVisibility: visible }, // what to update
      { new: true } // return updated document instead of old one
    );

    res.json({
      success: true,
      message: `All feedbacks for user ${visible ? "shown" : "hidden"
        } successfully`,
      data: feedBackUpdate,
    });
  } catch (error) {
    console.error("Error in toggleVisibilityByUserId:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};



exports.toggleSingleFeedbackByUserId = async (req, res) => {
  try {
    const { feedId } = req.query;
    let feedData = await Feedback.findById(feedId);
    feedData.disable = !feedData?.disable;
    await feedData.save();

    res.status(200).json({
      success: true,
      message:
        feedData.disable == true
          ? "College disable true successfully"
          : "College disable false successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

