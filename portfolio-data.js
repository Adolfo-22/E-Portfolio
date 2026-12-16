// Edit this file to update the portfolio. Save as UTF-8 and reload index.html.
// Text fields accept a string or an array of paragraphs. [] means awaiting final text.
// Use file names inside the indicated folder, e.g. { image: 'page-1.jpg', pdf: 'work.pdf' }.
window.PORTFOLIO = (() => {
  const asset = (folder, title, options = {}) => ({
    folder: 'assets/' + folder + '/', title, description: '', image: '', pdf: '',
    caption: '', alt: title, ...options
  });
  const evidence = (n, title, options) => asset('evidence/domain-' + n, title, options);
  const readingFile = (n, options) => asset('professional-readings/reading-' + n, 'Original reading PDF', options);

  const student = {
    name: 'Cindy Pearl E. Gonzaga', surname: 'Gonzaga', shortName: 'Cindy Gonzaga', initials: 'CG',
    closingRole: 'Future Social Studies Educator',
    university: 'Bukidnon State University', college: 'College of Education',
    degree: 'Bachelor of Secondary Education', major: 'Social Studies',
    course: 'Experiential Learning Course', year: '2026–2027',
    teacher: 'Ma’am Desiree A. Barroso', grade: 'Grade 11',
    topic: 'Heograpiya at Kultura', dates: ['September 8, 2026', 'September 11, 2026'],
    portrait: {
      folder: 'img/logo/', image: 'logo.jpg', title: 'Profile picture',
      alt: 'Cindy Pearl E. Gonzaga in a graduation gown'
    },
    universityLogo: asset('logos', 'University logo', { image: '', alt: 'Bukidnon State University logo' }),
    collegeLogo: asset('logos', 'College logo', { image: '', alt: 'College of Education logo' })
  };

  const cover = {
    label: 'Teaching E-Portfolio',
    welcome: 'Welcome to my E-Portfolio',
    title: 'From Classroom Observation to Meaningful Teaching: A Journey of Professional Growth',
    lead: `I’m pursuing a ${student.degree} with a major in ${student.major}.`,
    intro: 'I’m a future Social Studies educator. This portfolio traces my learning through classroom observation, professional readings, and reflection.',
    quote: 'My journey as a teacher begins with my willingness to remain a learner.',
    heading: 'Explore My Learning Journey',
    links: [
      ['readings', 'Professional', 'Readings', '5 professional readings', 'book'],
      ['journals', 'Reflective', 'Journals', '5 reflective journal entries', 'feather'],
      ['domains', 'PPST', 'Domains', '7 professional standards', 'globe']
    ]
  };

  // Each item holds a permanent URL ID, navigation text, icon and optional page heading.
  const groups = [
    { name: 'Preliminaries', items: [
      ['home', 'Home', 'home', 'Cover Page'],
      ['acknowledgement', 'Acknowledgement', 'heart'],
      ['prayer', 'Teacher’s Prayer', 'prayer'],
      ['creed', 'Teacher’s Creed', 'scroll'],
      ['philosophy', 'Teaching Philosophy', 'bulb'],
      ['cv', 'Curriculum Vitae', 'person'],
      ['contents', 'Table of Contents', 'list']
    ] },
    { name: 'Portfolio Contents', items: [
      ['introduction', 'Introduction', 'book', 'From Classroom Observation to Meaningful Teaching'],
      ['certificate', 'Certificate of Completion', 'award'],
      ['readings', 'Professional Readings', 'library', 'III. Five Professional Readings with Reflections'],
      ['journals', 'Weekly Journals', 'journal', 'IV. Weekly Journals']
    ] },
    { name: 'Professional Standards', items: [
      ['domains', 'PPST Domains', 'layers', 'V. Experiences, Evidence, and Reflections on the Seven PPST Domains']
    ] },
    { name: 'Conclusion', items: [
      ['reflection', 'Overall Reflection', 'feather', 'Becoming the Teacher I Aspire to Be']
    ] }
  ];

  const laboratorySchool = student.university + ' – Secondary Laboratory School';
  const texts = {
    acknowledgement: [
      "First and foremost, I would like to express my deepest gratitude to Almighty God for granting me the wisdom, strength, patience, and determination to accomplish this e-portfolio and continue my journey toward becoming a professional educator.",
      "I sincerely thank Bukidnon State University, particularly the College of Education, for providing meaningful learning opportunities that allow pre-service teachers to connect educational theories with actual classroom practices. I am also grateful to our course instructor Ma'am Bebelou Irene A. Daanoy for the guidance, encouragement, and knowledge shared throughout our experiential learning journey.",
      "My heartfelt appreciation goes to Ma’am Desiree A. Barroso, my resource teacher, for allowing me to observe her classroom and learn from her teaching strategies, classroom management practices, and interactions with learners. Her dedication to teaching has inspired me to continuously develop my own professional competencies.",
      "I also extend my gratitude to the Grade 11 students whose participation and classroom experiences helped me understand the importance of learner-centered instruction, meaningful communication, and respect for individual differences.",
      "To my family, friends, and fellow pre-service teachers, thank you for your continuous encouragement, understanding, and support throughout this academic journey.",
      "Finally, I dedicate this portfolio to everyone who has contributed to my growth as a future educator. May the knowledge, experiences, and values I have gained guide me in becoming a competent, compassionate, and responsible Social Studies teacher."
    ],
    prayer: [
      "Heavenly Father,",
      "Thank You for blessing me with the opportunity to pursue the noble profession of teaching. As I continue my journey toward becoming an educator, grant me the wisdom to guide learners, the patience to understand their needs, and the courage to overcome challenges.",
      "Help me become a teacher who inspires rather than discourages, who listens rather than judges, and who recognizes the unique abilities of every learner. Teach me to create a classroom where kindness, fairness, respect, and understanding are always present.",
      "May my knowledge be used to enlighten young minds, my words to encourage those who struggle, and my actions to demonstrate integrity and compassion.",
      "Guide me in making responsible decisions and preparing meaningful learning experiences. Give me the humility to accept corrections, the willingness to improve, and the dedication to serve others through education.",
      "May I become an instrument of positive change, inspiring learners to discover their potential and contribute meaningfully to society.",
      "Bless my journey as a future educator, and may everything I do reflect Your goodness and love.",
      "Amen."
    ],
    creed: [
      "I believe that teaching is a meaningful profession founded on service, integrity, compassion, and responsibility.",
      "I believe that every learner possesses unique strengths, abilities, experiences, and potential. Therefore, I shall respect individual differences and provide equal opportunities for all learners to grow and succeed.",
      "I believe that education should develop not only academic knowledge but also critical thinking, moral values, social responsibility, and respect for humanity.",
      "As a future Social Studies teacher, I shall encourage learners to appreciate history, understand cultural diversity, examine social issues, and become informed and responsible citizens.",
      "I shall establish a learning environment where students feel safe, respected, and encouraged to express their ideas. I shall promote fairness, inclusivity, cooperation, and meaningful participation in every classroom activity.",
      "I shall continuously improve my knowledge and teaching competencies through reflection, professional learning, collaboration, and constructive feedback.",
      "Above all, I shall uphold the dignity of the teaching profession by demonstrating honesty, patience, accountability, and genuine concern for the welfare of my learners.",
      "I commit myself to becoming an educator who teaches with purpose, serves with humility, and inspires with compassion."
    ],
    philosophy: [
      "I believe that education is a powerful instrument for personal development and social transformation. Teaching should not simply involve the transmission of knowledge but should also empower learners to think critically, appreciate diversity, and become responsible members of society.",
      "My teaching philosophy is grounded in learner-centered and constructivist approaches, where students actively participate in constructing knowledge through meaningful experiences, discussions, reflection, and collaboration. My classroom observations helped me appreciate the importance of connecting lessons to students’ prior knowledge and everyday experiences.",
      "As a future Social Studies teacher, I aim to make learning relevant by connecting historical events, geographical concepts, cultural practices, political systems, and contemporary social issues to the realities of learners’ lives. I believe that students learn more meaningfully when they understand how classroom concepts relate to their communities and society.",
      "I also believe that inclusivity and fairness should be reflected in classroom routines, instructional materials, and assessment practices. Every learner deserves equal opportunities regardless of gender, cultural background, ability, or personal circumstances.",
      "Furthermore, effective teaching requires thoughtful preparation, appropriate instructional resources, organized classroom management, and continuous professional reflection. I recognize that teachers must remain flexible and responsive to the changing needs of learners.",
      "Ultimately, my goal is to become a competent, compassionate, and reflective educator who inspires students to become knowledgeable, socially aware, respectful, and responsible citizens."
    ],
    introduction: [
      "Experiential learning plays an essential role in preparing future educators by providing opportunities to connect educational theories with actual classroom practices. It allows pre-service teachers to develop a deeper understanding of the teaching profession through observation, participation, reflection, and the preparation of meaningful instructional activities.",
      "As a Bachelor of Secondary Education major in Social Studies student at Bukidnon State University, I recognize the importance of developing professional competencies that will enable me to respond effectively to the diverse needs of learners.",
      `During my classroom exposure at ${laboratorySchool}, I had the opportunity to observe a Grade 11 class under the guidance of Ma’am Desiree A. Barroso. My classroom observations on September 8 and 11, 2026, focused on the discussion of ${student.topic}. Through these observations, I gained valuable insights into classroom routines, instructional strategies, questioning techniques, student engagement, and the importance of connecting academic concepts to learners’ everyday experiences.`,
      "Aside from classroom observations, I accomplished various learning activities related to gender-sensitive classroom practices, inclusive instructional materials, fair assessment strategies, and the management of the learning environment and resources. These activities included designing an inclusive group project, identifying and revising gender-biased instructional materials and assessment items, preparing an ideal classroom layout, and developing a routine and resource plan.",
      "These experiences helped me understand that effective teaching requires more than mastery of subject matter. Teachers must also establish positive relationships with learners, provide appropriate learning resources, recognize individual differences, and create an organized and inclusive learning environment.",
      "This e-portfolio presents a collection of my classroom observations, professional readings, reflective journals, learning activities, and accomplishments aligned with the seven domains of the Philippine Professional Standards for Teachers (PPST).",
      "It serves as a reflection of my developing professional identity and my commitment to becoming a competent, compassionate, inclusive, and responsible Social Studies educator."
    ],
    reflection: [
      "My experiential learning journey has been a meaningful opportunity to explore the realities, responsibilities, and challenges of the teaching profession. Through classroom observations, learning modules, instructional activities, professional readings, and reflective practices, I have developed a deeper understanding of what it means to become an effective educator.",
      "Observing Ma’am Desiree A. Barroso during the Grade 11 discussions on geography and culture allowed me to appreciate the importance of effective instructional strategies, meaningful questioning, classroom management, and learner participation. These experiences helped me understand that teaching becomes more meaningful when students are encouraged to connect academic concepts with their personal experiences.",
      "My learning activities on gender-sensitive classroom practices, inclusive instructional materials, and fair assessment further strengthened my understanding of diversity and equality. I realized that teachers have an important responsibility to challenge stereotypes and provide every learner with opportunities to participate, develop confidence, and achieve academic success.",
      "Through Module 3, I also learned that effective teaching requires thoughtful classroom organization, consistent routines, appropriate instructional resources, and positive relationships. A well-managed learning environment should encourage cooperation, independence, creativity, and meaningful participation.",
      "The seven domains of the Philippine Professional Standards for Teachers have guided me in recognizing the knowledge, skills, attitudes, and professional values that I need to develop. They remind me that becoming a teacher requires more than academic competence. It also demands compassion, integrity, responsibility, inclusivity, and a commitment to continuous professional growth.",
      "As a future Social Studies teacher, I aspire to establish a classroom where learners feel safe, respected, and motivated to explore the world around them. I want to encourage students to think critically, appreciate cultural diversity, understand social issues, and become informed and responsible citizens.",
      "This e-portfolio represents not only the activities I have accomplished but also the valuable lessons, realizations, and professional values I have gained throughout my experiential learning journey. It serves as a reminder that every observation, challenge, and learning opportunity contributes to the development of my professional identity.",
      "As I move forward in my journey, I will carry these experiences with gratitude, determination, and a genuine commitment to the teaching profession. I aspire to become an educator who teaches with purpose, leads with integrity, and inspires learners to reach their fullest potential."
    ]
  };
  const values = [
    ['Learner-Centered Education', 'person'], ['Constructivist Learning', 'layers'],
    ['Inclusive Education', 'people'], ['Critical Thinking', 'bulb'],
    ['Responsible Citizenship', 'globe'], ['Lifelong Learning', 'book']
  ];
  const cv = {
    role: 'Pre-Service Social Studies Teacher',
    profile: 'A dedicated Bachelor of Secondary Education student majoring in Social Studies with a passion for meaningful, inclusive, and learner-centered education. Equipped with foundational knowledge and experience in classroom observation, instructional planning, assessment development, and technology integration. Committed to continuous professional growth and creating a supportive learning environment that promotes critical thinking, cultural appreciation, and active student participation.',
    // Remove any contact details you do not want to publish before deployment.
    contact: {
      email: 'cindypearlg@gmail.com',
      phone: '09623567866',
      location: 'Halapitan, San Fernando, Bukidnon'
    },
    skills: [
      'Lesson Planning and Development', 'Classroom Management', 'Instructional Material Preparation',
      'Social Studies Education', 'Assessment Development', 'Technology Integration',
      'Learner-Centered Instruction', 'Inclusive Education', 'Communication and Presentation',
      'Critical Thinking', 'Teamwork and Collaboration', 'Time Management'
    ],
    education: [
      { program: student.degree + ' – Major in ' + student.major, school: student.university, years: '2023–2027' },
      { program: 'Senior High School', school: 'Halapitan National High School', strand: 'HUMSS', years: '2021–2023' },
      { program: 'Junior High School', school: 'Halapitan National High School', years: '2016–2021' },
      { program: 'Elementary Education', school: 'Halapitan Central Elementary School', years: '2010–2016' }
    ],
    experience: [
      {
        title: 'Field Study 1 – Pre-Service Teacher', year: '2026',
        institution: laboratorySchool,
        activities: [
          'Conducted classroom observations to analyze teaching strategies, classroom management, and student engagement.',
          'Evaluated teaching practices based on the Philippine Professional Standards for Teachers (PPST).',
          'Conducted a learner interview to understand students’ interests, strengths, and learning difficulties.',
          'Analyzed assessment tools and instructional materials used in classroom settings.',
          'Completed reflective coursework to strengthen professional knowledge and teaching competencies.'
        ]
      },
      {
        title: 'Instructional Planning and Development', year: '2026',
        institution: student.university + ' – ' + student.college,
        activities: [
          'Collaborated with group members in developing a Grade 11 Social Studies lesson plan entitled Kultura at Paglaban sa Hilaga: Mga Pamayanang Ilaya ng Cordillera.',
          'Developed an enhanced instructional plan incorporating inclusive and learner-centered teaching strategies.',
          'Designed learning activities and assessment tools aligned with curriculum competencies.',
          'Integrated digital and traditional instructional materials to support diverse learning needs.',
          'Participated in collaborative planning and reflective activities to improve instructional practices.'
        ]
      }
    ],
    outputs: [
      {
        title: 'Enhanced Instructional Plan Development',
        description: 'Collaboratively developed an inclusive and learner-centered instructional plan for Grade 11 students, integrating technology, collaborative activities, and varied assessment strategies.'
      },
      {
        title: 'Classroom Observation and Analysis',
        description: 'Conducted classroom observations and reflective analyses focusing on effective teaching methods, classroom management, learner diversity, and assessment practices.'
      },
      {
        title: 'Experiential Learning Coursework',
        description: 'Developed professional knowledge and teaching competencies through twelve coursework activities covering instructional planning, assessment, inclusive education, classroom management, and learner-centered teaching.'
      }
    ],
    training: [],
    references: []
  };
  const introduction = {
    heading: 'I. Introduction',
    focus: ['Gender-sensitive classroom activities', 'Inclusive instructional materials',
      'Fair assessment practices', 'Management of the learning environment and resources'],
    gallery: [asset('journals', 'Grade 11 Classroom Observation', {
      image: 'classroom-observation.png',
      caption: 'Figure 1. Grade 11 students work at their desks during a classroom activity.',
      alt: 'View from the back of the classroom showing students seated in groups and an activity displayed on a screen beside the board.'
    })]
  };
  const certificate = asset('certificates', 'Certificate of Completion', {
    image: '', pdf: '', description: '', caption: '', alt: 'Certificate of Completion for Cindy Pearl E. Gonzaga'
  });

  const readings = [
    {
      title: 'Principles of Instruction: Research-Based Strategies That All Teachers Should Know',
      author: 'Barak Rosenshine', year: '2012',
      source: 'https://www.aft.org/ae/spring2012/rosenshine',
      publication: 'American Educator',
      summary: [
        "Rosenshine presents research-based instructional principles that support effective teaching and meaningful learning. These principles include reviewing previous lessons, presenting new information gradually, asking meaningful questions, checking students’ understanding, providing guided practice, and offering appropriate learning support. The article emphasizes the importance of connecting new information with existing knowledge and regularly monitoring learners’ progress."
      ],
      reflection: [
        "This professional reading helped me understand that effective instruction requires careful preparation, organized presentation of information, and continuous monitoring of students’ understanding.",
        "I was able to relate these principles to my first classroom observation on September 8, 2026, when Ma’am Desiree A. Barroso reviewed the previous examination before introducing the topic Heograpiya at Kultura. She also encouraged students to express their opinions and connect the discussion to their existing knowledge.",
        "This experience made me realize that reviewing previous learning can help students establish meaningful connections between familiar and unfamiliar concepts. Asking appropriate questions also allows teachers to identify learners’ understanding and encourage active participation.",
        "As a future Social Studies teacher, I intend to begin my lessons with short reviews, present information in manageable portions, and incorporate questions that encourage students to analyze historical events and social issues. I will also provide appropriate guidance to learners who experience difficulties.",
        "Through this reading, I realized that effective teaching requires more than delivering information. It involves guiding learners throughout the learning process and ensuring that they develop meaningful understanding."
      ],
      file: readingFile(1, {
        title: 'Original copy of the professional reading',
        pdf: 'principles-of-instruction.pdf', image: 'principles-of-instruction-p1.png',
        caption: 'American Educator · Spring 2012 · First page of 9',
        alt: 'First page of Principles of Instruction by Barak Rosenshine, showing the title and opening text of the article.'
      })
    },
    {
      title: 'Improving Behaviour in Schools', author: 'Education Endowment Foundation', year: '2019',
      source: 'https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/behaviour/',
      summary: [
        "This guidance report presents evidence-informed recommendations for improving student behavior and establishing positive learning environments. It emphasizes understanding learners, developing supportive relationships, maintaining consistent expectations, and incorporating practical classroom management approaches into daily routines."
      ],
      reflection: [
        "This professional reading strengthened my understanding that classroom management involves more than maintaining discipline. It requires teachers to establish positive relationships, communicate clear expectations, and create an organized learning environment.",
        "During my classroom observation, I noticed how the resource teacher addressed attendance concerns and gained students’ attention before proceeding with the lesson. These simple routines contributed to an organized beginning of the classroom discussion.",
        "I was also able to connect this reading to our Module 3 activities, particularly the preparation of my ideal classroom layout and routine and resource plan. These activities helped me recognize the importance of classroom organization, consistent procedures, accessible instructional materials, and positive student-teacher interaction.",
        "As a future Social Studies teacher, I intend to establish routines that encourage responsibility, cooperation, active listening, and respect for different opinions. I will also strive to understand learners’ individual circumstances before responding to behavioral concerns.",
        "This reading reminded me that effective classroom management should promote both discipline and belonging. A well-managed classroom provides opportunities for students to participate confidently and develop positive attitudes toward learning."
      ],
      file: readingFile(2, {
        title: 'Original copy of the professional reading',
        pdf: 'improving-behaviour-in-schools.pdf', image: 'improving-behaviour-in-schools-p1.png',
        caption: 'EEF Guidance Report · 2019 · First page of 52',
        alt: 'Cover of Improving Behaviour in Schools, a guidance report by the Education Endowment Foundation.'
      })
    },
    {
      title: 'Introduction to Gender-Responsive Teaching Methods',
      author: 'United States Agency for International Development (USAID)', year: '2018',
      source: 'https://www.ungei.org/publication/introduction-gender-responsive-teaching-methods',
      summary: [
        "This professional resource introduces gender-responsive teaching practices that address classroom organization, instructional materials, teacher-learner interaction, teaching competencies, and teacher biases. It encourages educators to examine their practices and establish learning environments that support equitable participation."
      ],
      reflection: [
        "This professional reading helped me recognize the important responsibility of teachers in promoting gender equality and inclusivity inside the classroom.",
        "I was able to connect its concepts to my gender-sensitive classroom activity entitled Everyone Has a Role: Inclusive Group Project. In preparing this activity, I identified possible stereotypes associated with assigning responsibilities during group work.",
        "I realized that expecting boys to perform leadership roles while assigning girls to writing or organizational tasks may unintentionally limit learners’ opportunities. Teachers must therefore provide students with opportunities to explore different responsibilities based on their interests and abilities.",
        "Through this reading and my learning activity, I developed a deeper appreciation of gender-fair language, equal participation, and the importance of challenging traditional stereotypes.",
        "As a future Social Studies teacher, I intend to create classroom activities that allow every learner to participate, communicate, collaborate, and develop leadership skills. I will also examine my own decisions to ensure that my teaching practices remain fair and inclusive.",
        "This professional resource reminded me that gender-responsive education begins with everyday classroom decisions. Even simple changes in language, routines, and responsibilities can help establish a more respectful learning environment."
      ],
      file: readingFile(3, {
        title: 'Original copy of the professional reading',
        pdf: 'gender-responsive-teaching-methods.pdf', image: 'gender-responsive-teaching-methods-p1.png',
        caption: 'USAID Presentation · 2018 · First page of 17',
        alt: 'Title slide of Introduction to Gender-Responsive Teaching Methods.'
      })
    },
    {
      title: 'Gender Sensitivity in Textbooks in Secondary Education in Bhutan',
      author: 'Tshewang Dorji', year: '2021',
      publication: 'International Journal of Asian Education, 2(3), 343–355',
      source: 'https://doi.org/10.46966/ijae.v2i3.170',
      alternate: { label: 'ERIC Full-Text Copy', url: 'https://files.eric.ed.gov/fulltext/ED629078.pdf' },
      summary: [
        "The study examines gender representation in secondary education textbooks in Bhutan. It explores how textbook content, illustrations, examples, and learning activities may reflect gender imbalances and stereotypes. The research highlights the need for educators and curriculum developers to examine educational materials critically and promote more balanced representations."
      ],
      reflection: [
        "This professional reading made me realize that instructional materials can influence learners’ understanding of social roles, personal abilities, and career opportunities.",
        "During our Module 2 activity, I examined a visual instructional material that portrayed a male doctor and female nurses. Although such professional roles exist in real life, repeatedly presenting these portrayals without alternative examples may contribute to stereotypical expectations.",
        "I also revised an instructional worksheet that presented traditional gender-based responsibilities. Through this activity, I learned how instructional materials could be improved by showing cooperation, shared responsibilities, and balanced representation.",
        "As a future Social Studies teacher, I recognize the importance of presenting the contributions of individuals from different genders, cultures, and social backgrounds. Historical narratives and educational materials should provide learners with opportunities to appreciate diverse perspectives.",
        "I intend to carefully examine the pictures, examples, texts, and activities that I use in my future classroom. I will ensure that these resources encourage fairness and respect rather than reinforce limiting assumptions.",
        "This reading strengthened my commitment to developing instructional materials that promote critical thinking, inclusivity, and appreciation for diversity."
      ],
      file: readingFile(4, {
        title: 'Original copy of the professional reading',
        pdf: 'gender-sensitivity-in-textbooks.pdf', image: 'gender-sensitivity-in-textbooks-p1.png',
        caption: 'International Journal of Asian Education · 2021 · First page of 13',
        alt: 'First page of Gender Sensitivity in Textbooks in Secondary Education in Bhutan by Tshewang Dorji.'
      })
    },
    {
      title: 'Gender Equity, Equality and Learning Assessments: NEQMAP Thematic Review',
      author: 'Nordin Abd Razak and Karen Lamola', year: '2019',
      publication: 'UNESCO Bangkok – Network on Education Quality Monitoring in the Asia-Pacific',
      source: 'https://neqmap.bangkok.unesco.org/wp-content/uploads/2020/04/Thematic-review-gender-equity-equality-and-LA.pdf',
      summary: [
        "This thematic review examines the relationship between gender equality, educational equity, and learning assessments in the Asia-Pacific region. It highlights the importance of ensuring that assessments are inclusive and capable of measuring learners’ educational outcomes fairly. It also identifies the need for further attention to gender equity within assessment practices."
      ],
      reflection: [
        "This professional reading helped me appreciate the importance of fairness in educational assessment. Assessment should provide learners with equal opportunities to demonstrate their knowledge and skills without unnecessary barriers or stereotypical assumptions.",
        "I was able to relate this reading to our Revise for Fairness activity in Module 2. In this activity, I examined an assessment item that presented traditional household responsibilities based on gender. I revised the question to emphasize shared responsibilities and cooperation within the family.",
        "Through this experience, I realized that assessment questions do more than measure academic understanding. Their wording, context, and examples can also influence learners’ values and perceptions.",
        "As a future Social Studies teacher, I intend to prepare assessment tasks that are relevant, inclusive, and aligned with the intended learning competencies. I will carefully review assessment questions to ensure that they do not unfairly represent or disadvantage particular groups.",
        "I also recognize the importance of providing constructive feedback that encourages improvement and meaningful understanding.",
        "This professional reading strengthened my belief that assessment should promote learning, fairness, and equal opportunities for all students."
      ],
      file: readingFile(5, {
        title: 'Original copy of the professional reading',
        pdf: 'gender-equity-equality-and-learning-assessments.pdf', image: 'gender-equity-equality-and-learning-assessments-p1.png',
        caption: 'NEQMAP Thematic Review · 2019 · First page of 11',
        alt: 'First page of Gender Equity, Equality and Learning Assessments by Nordin Abd Razak and Karen Lamola.'
      })
    }
  ];

  // Shared artifacts appear in every relevant section. Editing one updates all its uses.
  const worksheet = evidence(1, 'Classroom Observation Worksheet');
  const before = evidence(5, 'Original Assessment Item · PDF p. 6', {
    image: 'module-2-p6.png',
    description: '“A mother prepares food for her family while the father earns money for the household. What roles do mothers and fathers normally perform?”',
    alt: 'Page 6 of Module 2 with the original worksheet and question about household roles.'
  });
  const after = evidence(5, 'Revised Assessment Item · PDF p. 8', {
    image: 'module-2-p8.png',
    description: '“Maria and Carlos both work and share responsibilities at home. Maria prepares dinner while Carlos helps their child with homework. How does sharing responsibilities contribute to a healthy family relationship?”',
    alt: 'Page 8 of Module 2 with the revised worksheet, question on shared responsibilities, and justification.'
  });
  const module2 = evidence(5, 'Module 2 Reflection Paper');

  const observationWeek = 'Week 1: Classroom Observation';
  const journals = [
    {
      title: 'Discovering Effective Classroom Practices',
      week: observationWeek, date: student.dates[0],
      teacher: student.teacher, grade: student.grade, topic: student.topic,
      experience: [
        "During my first day of classroom observation, I had the opportunity to observe the teaching practices of Ma’am Desiree A. Barroso in a Grade 11 classroom.",
        "Before introducing the lesson, the teacher attended to classroom concerns, particularly the reporting of student absences. She also reviewed the previous examination to help learners recall important concepts and prepare for the next discussion.",
        "The lesson focused on Heograpiya at Kultura. The teacher gained the students’ attention and encouraged them to share their opinions regarding the topic. Instead of relying entirely on direct instruction, she provided opportunities for students to express their ideas and relate the lesson to their personal experiences.",
        "I observed that meaningful questioning was an important part of the teaching process. It encouraged students to participate and allowed the teacher to explore their existing knowledge."
      ],
      reflection: [
        "My first classroom observation helped me understand that effective teaching begins with proper classroom preparation and organization. Addressing attendance concerns and reviewing previous learning can contribute to a productive classroom environment.",
        "I also realized that encouraging students to express their opinions makes learning more interactive and meaningful. As a future Social Studies teacher, I want to provide learners with opportunities to analyze information, share their perspectives, and connect academic concepts to real-life situations.",
        "This experience strengthened my appreciation of patience, communication, flexibility, and meaningful learner participation."
      ]
    },
    {
      title: 'Understanding Culture Through Meaningful Learning',
      week: observationWeek, date: student.dates[1], topic: 'Culture as a Way of Life',
      experience: [
        "During my second day of classroom observation, the discussion focused on culture and its significance in people’s daily lives.",
        "Culture was introduced as a way of life that encompasses various aspects of human behavior, beliefs, practices, and social interactions. The discussion included different elements of culture, such as expression, beliefs, language, ways of living, arts, clothing, food, and traditions.",
        "These concepts demonstrated how culture shapes the identity and experiences of individuals and communities.",
        "I also noted that the teacher provided reading materials in advance. This practice allowed learners to become familiar with the lesson content before the classroom discussion."
      ],
      reflection: [
        "This observation helped me appreciate the importance of connecting Social Studies lessons to the realities of learners’ lives. Culture becomes more meaningful when students recognize its presence in their language, beliefs, traditions, clothing, and daily practices.",
        "I also realized that providing reading materials before a lesson can encourage independent preparation and meaningful classroom participation.",
        "As a future Social Studies teacher, I intend to incorporate culturally relevant examples and appropriate reading materials into my instruction. I will encourage learners to appreciate their own cultural identity while respecting the beliefs and traditions of others.",
        "This experience reminded me that Social Studies education should develop both academic understanding and respect for cultural diversity."
      ]
    },
    {
      title: 'Creating Equal Opportunities Through Inclusive Group Activities',
      activity: 'Gender-Sensitive Classroom Activity Plan',
      experience: [
        "As part of our learning activities, I prepared a gender-sensitive classroom activity plan entitled Everyone Has a Role: Inclusive Group Project.",
        "The activity involved assigning different responsibilities, such as leader, researcher, writer, presenter, timekeeper, and materials manager. Learners would be encouraged to select responsibilities based on their interests and abilities rather than their gender.",
        "I identified potential gender stereotypes that might occur during collaborative activities and proposed strategies such as rotating responsibilities, using gender-fair language, and encouraging equal participation."
      ],
      reflection: [
        "This activity helped me understand that classroom routines can unintentionally reinforce gender stereotypes. Teachers must carefully consider their decisions because these can influence learners’ confidence, participation, and perceptions of their abilities.",
        "I realized that providing equal opportunities allows learners to explore their strengths and develop new competencies.",
        "As a future educator, I intend to establish classroom activities where all learners can participate, lead, collaborate, and contribute without being limited by stereotypes.",
        "This experience strengthened my commitment to promoting fairness, equality, cooperation, and inclusivity in my future classroom."
      ]
    },
    {
      title: 'Promoting Fairness Through Instruction and Assessment',
      activity: 'Module 2 – Inclusive Instructional Materials and Assessment Practices for Meaningful Learning',
      experience: [
        "In Module 2, I accomplished activities that focused on identifying gender stereotypes in instructional materials and assessment practices.",
        "I examined a visual material that portrayed traditional professional roles and analyzed how such representations could influence learners’ perceptions of gender.",
        "Through the Revise for Fairness activity, I also revised an instructional worksheet and assessment question that presented gender-based responsibilities. The revised materials emphasized cooperation, shared responsibilities, and balanced representation.",
        "I provided a justification explaining how these revisions contributed to gender-sensitive teaching and assessment."
      ],
      reflection: [
        "Through this activity, I realized that instructional materials and assessment tasks can influence learners’ beliefs, values, and expectations.",
        "Teachers must therefore examine educational resources carefully to ensure that they do not reinforce stereotypes or exclude particular groups.",
        "As a future Social Studies teacher, I intend to prepare instructional materials that represent diverse individuals fairly and promote respect for different perspectives. I will also develop assessment tasks that measure learners’ knowledge and competencies without unnecessary gender-based assumptions.",
        "This experience helped me understand that inclusivity must be reflected not only in classroom interactions but also in the educational materials and assessments used by teachers."
      ]
    },
    {
      title: 'Building an Organized and Meaningful Learning Environment',
      activity: 'Module 3 – Managing the Learning Environment and Resources',
      experience: [
        "Module 3 provided opportunities to examine the importance of classroom management, instructional resources, and inclusive learning environments.",
        "I accomplished activities entitled My Ideal Learning Environment, Classroom Environment Observation Log, and Designing My Ideal Learning Environment.",
        "Through these activities, I examined classroom arrangement, established routines, instructional resources, teacher-student interaction, and learner engagement.",
        "I also designed an ideal classroom layout that included organized seating, clear pathways, a reading corner, and a Social Studies corner. In addition, I prepared a routine and resource plan that supported classroom organization and meaningful learning."
      ],
      reflection: [
        "This module helped me recognize that effective classroom management involves more than maintaining discipline. It requires thoughtful planning, consistent routines, accessible learning resources, and positive relationships.",
        "I realized that classroom arrangement can influence students’ concentration, participation, and collaboration. Providing clear expectations and accessible resources can also encourage learners to become more responsible and independent.",
        "As a future Social Studies teacher, I intend to establish a learning environment that supports individual learning, group discussions, and meaningful exploration of historical and social concepts.",
        "This experience encouraged me to become an organized, flexible, and inclusive educator who responds effectively to learners’ diverse needs."
      ]
    }
  ];
  // Each row pairs a file with its relevance to this particular domain.
  const domains = [
    {
      title: 'Content Knowledge and Pedagogy', icon: 'book',
      theme: 'Making Learning Relevant and Meaningful',
      description: 'Subject knowledge, questioning, and the connections learners make with everyday life.',
      experience: [
        "During my classroom observations, I observed the instructional practices of Ma’am Desiree A. Barroso during Grade 11 discussions on geography and culture.",
        "The teacher used previous learning, meaningful questioning, and student opinions to introduce and explain lesson concepts. The discussion on culture also explored different aspects of people’s daily lives, including language, beliefs, traditions, clothing, food, and arts.",
        "These experiences helped me understand the importance of connecting subject matter knowledge with appropriate teaching strategies that encourage meaningful learner participation."
      ],
      artifacts: [],
      reflection: [
        "My classroom observations helped me understand that effective teaching requires both mastery of subject matter and the ability to communicate information in ways that learners can understand.",
        "During the discussion on geography and culture, I observed how the teacher encouraged students to express their ideas and relate lesson concepts to their experiences. This approach demonstrated the importance of making Social Studies meaningful and relevant.",
        "I realized that teaching should not focus solely on memorization or direct instruction. Learners should be provided with opportunities to ask questions, examine information, and develop their own understanding of important concepts.",
        "As a future Social Studies teacher, I intend to use maps, timelines, historical sources, culturally relevant examples, and guided discussions to strengthen learners’ understanding. I will also encourage students to examine different perspectives and develop evidence-based conclusions.",
        "This domain strengthened my commitment to continuously improving my subject knowledge and pedagogical competencies. I aspire to become an educator who provides accurate information while encouraging critical thinking, meaningful participation, and independent learning."
      ],
      gallery: [evidence(1, 'Grade 11 Classroom Observation', {
        image: 'classroom-observation.png', pdf: '',
        alt: 'Students face the whiteboard as their teacher adds a branch to a concept map.',
        caption: 'The teacher uses a concept map to show how ideas about culture are connected.'
      })]
    },
    {
      title: 'Learning Environment', icon: 'school',
      theme: 'Creating a Safe and Supportive Space for Learning',
      description: 'Classroom space, routines, and resources that support participation.',
      experience: [
        "During my first classroom observation, I observed how the resource teacher addressed attendance concerns, gained students’ attention, and established an organized transition from reviewing the previous examination to introducing a new topic.",
        "Through Module 3, I further examined classroom management practices, established routines, classroom arrangement, instructional resources, and positive teacher-student relationships.",
        "I also prepared an ideal classroom layout and routine and resource plan that supported accessibility, individual learning, and collaborative activities."
      ],
      artifacts: [],
      reflection: [
        "My experiences helped me recognize that a positive learning environment is not established through strict discipline alone. It requires consistent routines, clear expectations, accessible resources, and respectful relationships between teachers and learners.",
        "During my classroom observation, I learned that addressing classroom concerns before the lesson and gaining students’ attention contribute to an organized discussion.",
        "Through Module 3, I also realized that classroom arrangement influences students’ participation, concentration, and opportunities for collaboration. Designing my ideal learning environment allowed me to consider the importance of accessible learning materials and appropriate spaces for individual and group activities.",
        "As a future Social Studies teacher, I intend to establish consistent classroom routines while encouraging learners to express their ideas respectfully. I will create opportunities for students to participate without fear of embarrassment or discrimination.",
        "This domain reminded me that classroom management should promote responsibility, cooperation, confidence, and belonging. I aspire to create a learning environment where students feel safe, respected, and motivated to learn."
      ],
      gallery: [evidence(2, 'Grade 11 Learning Environment', {
        image: 'classroom-environment.png', pdf: '',
        alt: 'Grade 11 students sit at desks in a classroom with windows on the left and a whiteboard and screen at the front.',
        caption: 'The desks are grouped together, leaving a wide aisle along the side of the classroom.'
      })]
    },
    {
      title: 'Diversity of Learners', icon: 'people',
      theme: 'Recognizing Differences and Promoting Equal Opportunities',
      description: 'Inclusive group roles and materials that respect differences among learners.',
      experience: [
        "Through our gender-sensitive classroom activities, I developed a deeper understanding of the importance of respecting learners’ individual differences.",
        "I designed an inclusive group activity entitled Everyone Has a Role: Inclusive Group Project, which encouraged learners to perform different responsibilities regardless of their gender.",
        "In Module 2, I also examined and revised instructional materials containing gender stereotypes. These activities allowed me to explore strategies for promoting balanced representation, inclusive language, and equal learning opportunities."
      ],
      artifacts: [],
      reflection: [
        "Through my learning activities, I realized that every learner deserves equal opportunities regardless of gender, cultural background, ability, or personal circumstances.",
        "Preparing my gender-sensitive group activity helped me understand that assigning responsibilities based on traditional stereotypes may limit learners’ confidence and development. Instead, students should be encouraged to explore different roles based on their interests, strengths, and willingness to learn.",
        "The activities in Module 2 also helped me recognize that instructional materials can influence learners’ perceptions of social roles. Revising biased examples allowed me to appreciate the importance of balanced representation and inclusive language.",
        "As a future Social Studies teacher, I intend to provide learning experiences that recognize individual differences and encourage respect for cultural and social diversity. I will also create opportunities for every learner to participate, communicate, and develop leadership skills.",
        "This domain strengthened my commitment to becoming an inclusive educator who promotes fairness, equality, empathy, and respect for every learner."
      ],
      gallery: [evidence(3, 'Different Ways to Participate', {
        image: 'classroom-participation.png', pdf: '',
        alt: 'Grade 11 students sit in small groups with notebooks and worksheets while a teacher stands beside their desks.',
        caption: 'During a Grade 11 activity, some students write at their desks while others talk with classmates.'
      })]
    },
    {
      title: 'Curriculum and Planning', icon: 'list',
      theme: 'Planning Purposeful and Responsive Instruction',
      description: 'Planning activities, instructional materials, and the use of classroom resources.',
      experience: [
        "My learning activities provided opportunities to develop classroom plans and instructional materials that promote meaningful and inclusive learning.",
        "Through the preparation of my gender-sensitive classroom activity plan, I identified activity procedures, possible challenges, strategies for inclusivity, and expected learning outcomes.",
        "Module 3 also provided opportunities to design an ideal classroom layout and prepare a routine and resource plan. Furthermore, my second classroom observation highlighted the importance of providing reading materials in advance to support learners’ preparation."
      ],
      artifacts: [],
      reflection: [
        "Through my learning activities, I realized that effective teaching begins with careful and purposeful planning. Teachers must identify learning objectives, prepare appropriate instructional materials, and design activities that respond to learners’ educational needs.",
        "The preparation of my gender-sensitive classroom activity plan allowed me to anticipate possible challenges and develop strategies that promote equal participation and meaningful collaboration.",
        "My classroom observation further emphasized the importance of preparation, particularly the practice of providing reading materials before classroom discussions. This approach can encourage learners to become familiar with lesson concepts and participate more confidently.",
        "As a future Social Studies teacher, I intend to develop organized and flexible instructional plans that connect learning competencies with meaningful activities, appropriate resources, and relevant assessment tasks.",
        "This domain reminded me that instructional planning is not simply an academic requirement. It is a professional responsibility that helps teachers provide purposeful, inclusive, and meaningful learning experiences."
      ],
      gallery: [evidence(4, 'Preparing Materials for a Classroom Activity', {
        image: 'classroom-activity-materials.png', pdf: '',
        alt: 'A laptop displays three question marks beside a printed handout and colorful packets on a table at the front of the classroom.',
        caption: 'A laptop, printed materials, and packets thanking students for their participation are ready for the Grade 11 activity.'
      })]
    },
    {
      title: 'Assessment and Reporting', icon: 'check',
      theme: 'Making Assessment Fair and Meaningful',
      description: 'Reviewing assessment items for fairness and explaining revisions.',
      experience: [
        "During my first classroom observation, I observed how the resource teacher reviewed a previous examination before introducing a new lesson. This experience helped me understand how assessment can support the review of important concepts and guide subsequent instruction.",
        "In Module 2, I accomplished the Revise for Fairness activity, which required identifying and revising gender-biased assessment materials.",
        "The original assessment item presented traditional household responsibilities based on gender. I revised the question to emphasize shared responsibilities, cooperation, and fairness within the family."
      ],
      artifacts: [],
      comparison: [before, after],
      reflection: [
        "Through my classroom observations and module activities, I realized that assessment should serve as a tool for improving learning rather than simply assigning grades.",
        "The review of the previous examination helped me recognize how assessment can provide information about learners’ prior knowledge and support subsequent instruction.",
        "Module 2 further strengthened my understanding of the importance of fairness in assessment design. I learned that assessment tasks should measure learners’ knowledge, understanding, and skills without reinforcing stereotypes or creating unnecessary barriers.",
        "By revising a gender-biased assessment item, I developed greater awareness of how the wording and context of questions can influence learners’ perspectives.",
        "As a future Social Studies teacher, I intend to prepare relevant and inclusive assessment tasks that encourage learners to analyze information, explain their reasoning, and demonstrate meaningful understanding. I will also provide constructive feedback and communicate learning progress responsibly.",
        "This domain reminded me that assessment should be purposeful, fair, transparent, and responsive to the needs of learners."
      ],
      gallery: [evidence(5, 'Module 2 – Inclusive Instructional Materials and Assessment Practices for Meaningful Learning', {
        pdf: 'module-2.pdf',
        caption: 'Revise for Fairness · 14-page PDF',
        description: "These artifacts demonstrate my developing ability to identify assessment bias and prepare more equitable assessment materials."
      })]
    },
    {
      title: 'Community Linkages and Professional Engagement', icon: 'globe',
      theme: 'Developing Professional Relationships and Social Responsibility',
      description: 'Professional relationships, reflection, and responsibilities beyond the classroom.',
      experience: [
        "My classroom observation provided an opportunity to learn from an experienced educator and develop a deeper understanding of professional teaching responsibilities.",
        "Through observing Ma’am Desiree A. Barroso, I examined how teachers communicate with learners, manage classroom concerns, and facilitate meaningful classroom discussions.",
        "In accomplishing the Classroom Observation Worksheet, I also identified questions that I would like to explore during professional discussions, particularly regarding effective questioning techniques and responding to learners with different levels of understanding."
      ],
      artifacts: [],
      reflection: [
        "Teaching is a profession that requires collaboration, communication, and a willingness to learn from others. My classroom observation helped me appreciate the value of learning from experienced educators and recognizing the professional responsibilities associated with teaching.",
        "Observing my resource teacher allowed me to examine effective classroom practices and identify questions that can guide my professional development.",
        "I also understand that education is a shared responsibility involving teachers, learners, families, and the wider community. Establishing positive professional relationships can contribute to a supportive educational environment and promote learners’ holistic development.",
        "As a future Social Studies teacher, I aspire to connect classroom lessons with community experiences and encourage learners to develop civic awareness and social responsibility.",
        "I recognize the importance of maintaining confidentiality, demonstrating integrity, respecting institutional policies, and remaining open to professional guidance.",
        "This domain encouraged me to become a responsible and collaborative educator who values professional relationships and understands the importance of serving both learners and the wider community."
      ],
      gallery: [evidence(6, 'Learning from the Resource Teacher', {
        image: 'resource-teacher-observation.png', pdf: '',
        alt: 'A teacher holding a sheet of paper faces students seated on either side of a classroom aisle.',
        caption: 'The resource teacher addresses the Grade 11 class while a slide lists the topics for each group.'
      }), evidence(6, 'Professional Discussion', {
        image: 'professional-engagement-discussion.png', pdf: '',
        alt: 'A teacher speaks with three students beside a table with documents and classroom materials.',
        caption: 'A professional discussion about classroom activities and learning materials.'
      })]
    },
    {
      title: 'Personal Growth and Professional Development', icon: 'feather',
      theme: 'Embracing Reflection and Lifelong Learning',
      description: 'Learning from observation diaries, professional readings, and reflective practice.',
      experience: [
        "Throughout my experiential learning activities, I maintained personal observation notes and completed reflective activities that allowed me to examine my developing teaching competencies.",
        "My handwritten diary documented classroom routines, instructional strategies, learner participation, and discussions on geography and culture.",
        "I also accomplished reflection papers related to gender-sensitive classroom practices, inclusive instructional materials and assessment, and the management of the learning environment and resources.",
        "These activities provided opportunities to examine my professional beliefs, identify areas for improvement, and recognize the importance of continuous learning."
      ],
      artifacts: [
        [evidence(7, 'Handwritten Classroom Observation Diary'), "Documents personal learning experiences and insights."],
        [worksheet, "Records professional observations and reflective questions."],
        [evidence(7, 'Gender-Sensitive Classroom Reflection'), "Demonstrates awareness of fairness and inclusivity."],
        [module2, "Shows understanding of inclusive instruction and assessment."],
        [evidence(7, 'Module 3 Reflection Activities'), "Reflects developing classroom management competencies."],
        [evidence(7, 'Professional Readings', { section: 'readings' }), "Supports continuous professional learning."]
      ],
      reflection: [
        "My experiential learning journey helped me recognize that becoming an effective educator requires continuous reflection, dedication, and a willingness to improve.",
        "Maintaining a handwritten observation diary allowed me to document important classroom experiences and identify effective teaching practices that I can apply in the future. Through reflection, I learned that classroom experiences become more meaningful when they are carefully examined and connected to professional development.",
        "The completion of different module activities also strengthened my understanding of inclusivity, fairness, classroom management, instructional planning, and assessment practices.",
        "I recognize that professional development does not end after completing a degree. Teachers must continue exploring effective strategies, seeking constructive feedback, and responding to the changing needs of learners.",
        "As I continue my journey toward becoming a professional Social Studies teacher, I commit myself to lifelong learning, reflective practice, professional integrity, and continuous improvement.",
        "This domain reminded me that an effective teacher must also remain a dedicated learner who approaches every experience with humility, curiosity, and determination."
      ],
      gallery: [evidence(7, 'Handwritten Diary, Reflection Papers, and Professional Readings', {
        image: '', pdf: '',
        description: "These artifacts demonstrate my commitment to reflective practice, lifelong learning, and continuous professional development."
      })]
    }
  ];

  return { student, cover, groups, values, texts, cv, introduction, certificate, readings, journals, domains };
})();
