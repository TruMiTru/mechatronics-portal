const database = {
  academicRegulations: [
    { title: "MEC_FAQs", url: "https://docs.google.com/document/d/1GEC2hfZtTtn0gUZ_YtUnwcIVbKTTwvj86n9uxbXUgrQ/edit?usp=drivesdk" },
    { title: "MEC - Important Notes on Merit Scholarship Eligibility.pdf", url: "https://drive.google.com/file/d/1hObn_7AO_c5H1VOggUUf0zAkFrbcXhMe/view?usp=drivesdk" },
    { title: "20260325_239_QD-DHVD_Tuition fee Regulation_EN.pdf", url: "https://drive.google.com/file/d/1OizbMAgoVNwLuk7csuWRTHLpp43Q9OOc/view?usp=drivesdk" },
    { title: "MEC_Incident Report_Template.docx", url: "https://docs.google.com/document/d/1-qvizgF6L3dzv58s5JWpkbMX4b_eEDYv/edit?usp=drivesdk&ouid=111225748411063375532&rtpof=true&sd=true" },
    { title: "20260320_213_QD-DHVD_Ve viec ban hanh Quy dinh ve hoc bong tai nang cac chuong trinh dao tao trinh do DH-EN.pdf", url: "https://drive.google.com/file/d/1LRVucoYoN0Z_6bUT2aQ6cEQlUETt6LGJ/view?usp=drivesdk" },
    { title: "20260320_213_QD-DHVD_Ve viec ban hanh Quy dinh ve hoc bong tai nang cac chuong trinh dao tao trinh do DH-VIE.pdf", url: "https://drive.google.com/file/d/1GX6CcvtC0fH_6qjjl4WzSUwCyNjRokQF/view?usp=drivesdk" },
    { title: "MEC_Regulations_for_Students_on_Examination_Day", url: "https://docs.google.com/document/d/18xmVYX8ogwT6DeaWImtO3cle-KPX3Id_/edit?usp=drivesdk&ouid=111225748411063375532&rtpof=true&sd=true" },
    { title: "MEC Academic & Exam Registration Guide", url: "https://drive.google.com/file/d/1XuIxvhRXhKFX3w2OwDZnQMYATX4rM5Ll/view?usp=drivesdk" },
    { title: "HAW_Course-specific examination and study regulations for the Bachelor's  degree programme in Mechatronics at Hamburg University of Applied Sciences.pdf", url: "https://drive.google.com/file/d/1Mk7j64VLJRwcZjAoLXu_Yu81wVQmHV5l/view?usp=drivesdk" },
    { title: "HAW_Guidelines for the preliminary practical training for the Bachelor's degree programme in Mechatronics.pdf", url: "https://drive.google.com/file/d/17CFh-8ZSn99xzWReBStDp68w8SJGpCyx/view?usp=drivesdk" },
    { title: "[VGU Mail] Important Regulations on Basic Internship.pdf", url: "https://drive.google.com/file/d/1tvkarTJeJJmARYdOCc-0VCHTPV8llA4i/view?usp=drivesdk" },
    { title: "HAW_Admission and selection regulations.pdf", url: "https://drive.google.com/file/d/1Wy-EhJkNiy4BN6tvqSpH9ADiaQn1YWSD/view?usp=drivesdk" },
    { title: "HAW_General Course and Examination Regulations.pdf", url: "https://drive.google.com/file/d/1ZnSs0yf3dfuOvu5Uvu-5Ph02n9uT3xjG/view?usp=drivesdk" }
  ],
  forms: [
    {
      title: "Exam Postponement Request Form",
      link: "/forms/exam_postponement_request.pdf",
      description: "Form to request rescheduling of final exams due to documented medical or family emergencies."
    },
    {
      title: "Capstone Project Registration & Proposal Form",
      link: "/forms/capstone_project_registration.pdf",
      description: "Form for registering senior year mechatronics design project title, advisor, and team members."
    },
    {
      title: "Graduation Requirements Audit Checklist",
      link: "/forms/graduation_audit_checklist.pdf",
      description: "Self-assessment sheet to verify completion of core credits, electives, and internship hours prior to graduation."
    }
  ],
  curriculumDocuments: [
    {
      title: "Mechatronics Engineering Curriculum Map (2024 - 2028)",
      link: "/documents/curriculum_map_2024_2028.pdf",
      description: "Complete course sequence flowchart showing prerequisite paths and semester-by-semester requirements."
    },
    {
      title: "Undergraduate Program Syllabi Handbook",
      link: "/documents/mechatronics_course_syllabi.pdf",
      description: "Compilation of detailed syllabi, course outcomes, textbooks, and assessment schemes for all program courses."
    },
    {
      title: "Mechatronics Student Survival Guide & Handbook",
      link: "/documents/student_handbook_2025.pdf",
      description: "Essential information regarding lab safety, campus facilities, student organizations, and academic support."
    }
  ],
  faq: [
    {
      question: "How many credits are required to graduate from the Mechatronics Engineering program?",
      answer: "A minimum of 140 credits is required. This includes 52 credits of core engineering courses, 30 credits of basic math and sciences, 18 credits of general education, 28 credits of electives, and a 12-credit senior capstone project."
    },
    {
      question: "When and how do I register for the required industrial internship?",
      answer: "Students are eligible to register for the internship after completing at least 90 credits (typically during the summer after their third year). You must submit the Internship Placement form and obtain approval from the Internship Coordinator before commencing work."
    },
    {
      question: "What is the policy for failing a prerequisite course?",
      answer: "If you fail a prerequisite course, you cannot enroll in the follow-on course. You must retake and pass the failed course in a subsequent semester, which may affect your graduation timeline. Prerequisite waivers are granted only under exceptional circumstances."
    }
  ]
};
// Assign to window object to allow dynamic loading on both local server and file:// protocols
if (typeof window !== 'undefined') {
  window.database = database;
}

// Support ES modules if run in a module environment
if (typeof exports !== 'undefined') {
  module.exports = database;
}
