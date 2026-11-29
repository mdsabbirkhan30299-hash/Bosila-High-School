export interface Teacher {
  id: string;
  name: string;
  subject: string;
  address: string;
  photoUrl?: string;
}

export interface Leader {
  id: string;
  role: string;
  badgeVariant: 'primary' | 'dark';
  name: string;
  credentials: string;
  bio: string;
  photoUrl: string;
}

export interface FacilityClub {
  id: string;
  title: string;
  icon: string;
  description: string;
  schedule: string;
  location: string;
  coordinator: string;
}

export interface ScheduleSlot {
  day: string;
  time: string;
  detail: string;
}

export const SCHOOL_CREST_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD4Hl8Mg8GZz9E0FYdoufWq8gfQ8jmXaYmGK-axL8JIekEWOHlh-Kuo11CJNTbJWsZ7c_seHG5IAapUWzoydOUPiplKz1Ui8YduofWZLl8SnPR-IEkTgFb5W1m6dDRjKc4bfs9mTcVMf1qJCBYHGYA9PCR4A1cG976REe8rUw7D8a_t6Z-_rgV8ZZ6U_yS1gYYouVz0zBtnqj6kxRw3CHStjSDnHEQN4bLP6UjhVHiicYcwytsvURJQSvNz';

export const HERO_CAMPUS_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDa4ir6yuYpnPQ40KRC8x1lA1mjdp99tL5GFPMpxKG9D9ApbLsSoi5GTsRdvkkaYBGd-EIk1hgSi_c1pmSqOG_LunzW24-eNROCJ3R-QTVe7jtbXv0B27ASgF3_hA7HtDnZFM4c184m3NH-jPjZo3OWZSXToOF6DEgJUU68WBCT4S7NXKHrCQBo_ThQxQvSYs72h8VYOD90FWL5COV29_1A5PnxckFG89MyKEAzRt6RbCRb1N1CTLfPvXw';

export const LEADERS: Leader[] = [
  {
    id: 'principal',
    role: 'Principal',
    badgeVariant: 'primary',
    name: 'Mohammad Kamrul Zaman',
    credentials:
      'Mohammad Kamrul Zaman — Headmaster, Bosila High School | M.Sc. (Dhaka University), B.Ed. • 24 Years in Education',
    bio: 'Assuming office on September 1, 2023, the Headmaster of Bosila High School (est. 1978) leads the historic institution with a forward-looking vision tailored for the Fourth Industrial Revolution and a Smart Bangladesh. Dedicated to implementing the National Curriculum Framework 2021, he focuses on science-oriented, technology-driven, and life-based education. Through empowered teaching and strong collaboration with guardians and the community, he strives to nurture self-reliant, skilled, and worthy citizens for the nation.',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCZjH-w2vwXBdcYSUZ3TXhlf-CsepqH4FBGUXC1JUckyWrzOptdi_xZV1ff4rREbLtN_YRXYi2leV5fnVHQf6ygk8IRDHoODmEca2vvupe9JzPboZk5R8cvnc88_KDFvHzZG2-QJuXwz5MTg9YuBFRTQcsAMXsuAxYuo_7a9y3oVq5NPvbiCS5nHrAry-Nue8oiOe1_peJiu5OvkUjhGTZro-Xx2Op-CvWlIuCGXBxaGkDETXWIoPXFzQU',
  },
  {
    id: 'assistant-principal',
    role: 'Assistant Principal',
    badgeVariant: 'dark',
    name: 'MD NAZRUL ISLAM MREDA',
    credentials:
      'Md. Nazrul Islam Mreda — Assistant Principal, Bosila High School | Dedicated to Academic Excellence & Student Growth',
    bio: 'Md. Nazrul Islam Mreda, Assistant Headmaster of Bosila High School (est. 1978), works closely with the administration and faculty to maintain academic discipline, support modern and technology-friendly teaching, and guide students toward becoming self-reliant and capable citizens.',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBdmGrAGYs297fnWnAXbZ7wB8BJpXtuZyzJ5m178n87yKABmfn-dgKZM1VBUKT95ruCHnKp4AVz7m1i80-ljjjvGDYD0dowVCcItnhPsLdJHYHLQBhTZbQiATq_QedH6g4i_gzL-sAzoAcZJsqhpeFjhX7y3rgYCGYGuY0wRXRgc-rjU4rLIZwaossQnjPUXgyCkqGdByrw78WoG7Lp6xomwFmvHqf-e8cG9TxVYHkRHjl9AOmdAkQI9zB_',
  },
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: 'teacher-1',
    name: 'Mohib ullah',
    subject: 'Senior Faculty',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC1BeTI1FqhAP1NjxcWDPTrqm3jau70yH0Tck-M0iKMvlqOgYVCl_88Ehj5RAX05YaEWjDtVE5ENy95A8Sydo26yUSACd9BAoH7lmoszJsPDoL2YNkoSmcD8l_oEiNlvok2pbNhqmKqAvXL8-tUjuT3cvwQZ5565Gs7qJlSsLEJxZBL0Tw_0uRqao2Z1w4KfiZYeXz9KiTrXUtSfCRrpbGaDEVDb3jG954mwZlZGkd-x8Tk0J9bedZjDwb7',
  },
  {
    id: 'teacher-2',
    name: 'AKHIL KUMAR BISWAS',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4IfrTB3vyy9uPp3v271ITnrKQf0pE7WCe2bMJCfKx3fyaLuuWZ3W8dCSGUGQguRx9_39wlDUYzXFuXC8FA-wfXTw_RMTp-hGlPRLsodmH1I4w1aCRiizlHiw1P2xCmsqUq1m6RfhzQ5bMdYzbCq9c6P3oOHoXuckO3W84KQi88yESW0pVI6dM0L5D8Z7P_Lv3CsYVaMZfAVc8cajCQ1Bnb3l0LX3TGRTEYFr-wnb3YV--rEgoBsIA1W6R',
  },
  {
    id: 'teacher-3',
    name: 'MD.YOUNUS ALI',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBCLrzxKcNfIrX858G8IBZdiPoxFt24xGPbpyVoUSX2sieTSMlK3gXYpdCLwkkY5WOGrnBIZHlx1XunczV5rzOgJ8jQzvXbrQETK7RTRsnhNqveqYWPrqm5PSEFEYDbsCOqzz2ZaaR4iV9ujFdMW58tbtI6Yj6dhoNYiSGqPSd8nE-fdlHlO0aTgzXQ-QQT61LLEQD5jOY3smzXlEiQU2vHfSA_GXLhaqcR03Z6656cyPBuJZoypyjUN5Ju',
  },
  {
    id: 'teacher-4',
    name: 'MD.MAHMODUR RAHMAN',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCTZLAMYwfb5zBxpxl5fFay4XFQpl7WMzGQXMZJrpiRknVyBdwThcoJ9tNPa2F2rZ5aWU9YJyL2ikqQOmaMIBEfSxPzcuJwVvBgFYmBDmxeKAtQikghqARPr4t61xr2ZWASw8xQ5nbijyzwe5nD4J-ofwmcmsuICAlhvvLpp5V41dt7Z5UhUWBvtIsGiKSHz2wjju4-L-E4yk0j4ayb66IuxVHLMt4MjXI9sUfGbkBXPMgxG78qPUtrpJ0',
  },
  {
    id: 'teacher-5',
    name: 'MASUDUR RAHMAN',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD9avG3_2bvTU5RS4Aetdo4b8WkUQvNuI9iZZa0prlfiGnQyCY0ivwS-6V2axUt06Bo23t041WF3Xo5XuQsO7dBiYaWAC37Jv8xR4sV5-Wk3nHTCriogCPaiq2xyn48kDgZF-vW0Tw5XllqwL-Mlr1Pv_RFd_goXhTsMh90gMknIbBX7uif__q8mp5fLejDDFdlbT-vwfT3_bv17CjRfLqd2r-7lP7Jn9tg8U2id-4NxHrsK8D_y1p4smI',
  },
  {
    id: 'teacher-6',
    name: 'ISMOT ARA',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC3BxKjwYZqBZzY5iYWYzw9kIfzFWLcOQLMZzTn74e2hk-lTAuUy6tR7L0Dr7xXDE61FgjiwR14mDrgR3Lcmc0UyXfDvfecy7EZ4VOZ2jZ3rfatRutFwMJVQKn-zG8slMwy3IOjofRmOLouEV3vVTIVkPgdJOm8oIeErWUeQ8ubs5VYdaGn0jhDub1zyDaLOWIZ4P27krl1_yCy9Xt3HgWqrspSNcqC9RYJXE0KPCwRys1TgliGcgL6KtA5',
  },
  {
    id: 'teacher-7',
    name: 'ISMOT ARA',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB_16dfgqTfojecp1tOke8dtdUoSX-arJpILLzCrTJ3_eAMj2d-csjYMRiD34-Sib0dsW1d5UYx1XY-QGaU7eHN5g47E3rfCGmLD3ZHvCzs8AKkIvsp32OMpTiQCPczohZgkUYIQVNFpC8HfqIbajgy-VrW33QKL1OzmfFxhw4RgucpAM9VbAi9qnLEufiPV15n90WvU_G1j9xAMHpvqFBR7TzhMo1NCAuvxZVck5lRDCvtbQDTphyrTNKc',
  },
  {
    id: 'teacher-8',
    name: 'MOST. URIYA HUDA SANTA',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCCHTHi6FzxQHIJa0MdVeHqjfutiXn8sqqiFCrKdCKTy5m-Kp9t5XCzwgonH7ezGhPfVerB5Mz-DlGUsD-c1X-h3X7z5G_eZmM1oy-x58l9QHqq5POKMAW7GF8bEbSMgVaCqK4eeYwExX2XHqJx-sgv5-THI2HxVKF63F_6aBgBpHqaB-Ei7gDVRO2M3WEogNUn6yZAcYmIKIqldrqgUwnWL6pQTWkb_o9ppTEPvxs6EySkhtQZ5rioM_zn',
  },
  {
    id: 'teacher-9',
    name: 'TANJIATUL KOBRA',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB8UWQ69JEZWWfWxCXCswkfthd_Mtl39Ud8VbMjyl_5uYcJyGhifAQoXNLenMEXQ9CJv-6blIEMuI6ZjLWxI7rQUB4gk-wks4KZUExDgvYwj-5ASS_4jondhT-DR3CP_Rjm4rWocrg0kGL0GAqzkTud4E9okTt2sSO3PNMhiAoad0R2pswqsjOx4OgAxzjXCldmL11b7aDNOOzViY0XvOyvD8SK6jSUNuc09qX6fRaNbI7HboPYKktKyWNi',
  },
  {
    id: 'teacher-10',
    name: 'SUMAIA AKTER SUMI',
    subject: 'Subject Specialist',
    address: 'Bosila, Mohammadpur, Dhaka-1207',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCUF7CJI4P414K_U-62Nk2n39F_4dj2Y83i8sSyV5dAYTSLdhVlDNx0cqTu5rD6IYFLX1N5y6aDAGbJBiv1pEeOeQirxd61oNoLfgzSltTivegSk8LLvvx0uSgCc1GClR4dkidewHAxdF-jPdtyzUdc8FvRqYHmbN7vN0sORFOlGJZIDS_AaDjOW4Z1BKDMjU7I0EqwbPtUuaMXeK5ZfowUfxocjPudASARHpqr2k4mJyth-jvSIdNR-mI7',
  },
];

export const SPORTS_EXPERT = {
  badge: 'SPORTS EXPERT / PHYSICAL EDUCATION TEACHER',
  name: 'Md SAYUL ISLAM',
  bio: 'Leading daily physical fitness, inter-school football and cricket coaching, and annual athletics championships—building stamina, teamwork, and sportsmanship across every grade.',
  photoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrC530Qt-AVR6bFs8123l40UzJXmCxMowpq2dUZufPQS1MKCiqBYHyQvDBQLl6PwD-c8mPGZ4JmvHL_qCTplXH_8fAE_cZDhHvnF8berunnDM66aIYZ5j2PH8m-f_C6H73r7S97siXTcZ6NJdDHUFyhX5Le8XDs0jbBj7_Vv0RGX68FC4rqpLQrdcVaqWRM_aDvRVUAM6R5KtVsUIZ3I-_sirXo20SWU1TTaCRKA1Pk6xwME2e7FFClLKQw',
};

export const FACILITIES_CLUBS: FacilityClub[] = [
  {
    id: 'football',
    title: 'Football',
    icon: 'sports_soccer',
    description:
      'Structured afternoon practice and Dhaka Metropolitan inter-school football tournaments on our campus ground.',
    schedule: 'Sun, Tue & Thu • 3:30 PM – 5:00 PM',
    location: 'Main Campus Field',
    coordinator: 'Md Sayul Islam (Physical Education)',
  },
  {
    id: 'cricket',
    title: 'Cricket',
    icon: 'sports_cricket',
    description:
      'Dedicated net sessions, fielding drills, and annual school cricket league fostering young Bangladeshi talent.',
    schedule: 'Mon & Wed • 3:30 PM – 5:00 PM',
    location: 'Campus Cricket Nets & Ground',
    coordinator: 'Md Sayul Islam (Physical Education)',
  },
  {
    id: 'music-club',
    title: 'Music Club',
    icon: 'music_note',
    description:
      'Vocal and classical instrument training celebrating Nazrul Geeti, Rabindra Sangeet, and national cultural days.',
    schedule: 'Tue & Thu • 2:15 PM – 3:30 PM',
    location: 'Cultural & Auditorium Room (Floor 2)',
    coordinator: 'Cultural Faculty Wing',
  },
  {
    id: 'science-lab',
    title: 'Science Lab',
    icon: 'science',
    description:
      'Modern Physics, Chemistry, and Biology apparatus for hands-on SSC practicals and regional science fair projects.',
    schedule: 'Sun – Thu • 9:30 AM – 2:30 PM',
    location: 'Academic Block, Lab Wing 201–203',
    coordinator: 'Science Department Faculty',
  },
  {
    id: 'computer-lab',
    title: 'Computer Lab',
    icon: 'computer',
    description:
      'Sheikh Russel Digital Lab equipped with networked desktops for ICT curriculum, coding basics, and multimedia learning.',
    schedule: 'Sun – Thu • 8:30 AM – 3:00 PM',
    location: 'Digital Learning Center, Room 305',
    coordinator: 'ICT Department Faculty',
  },
  {
    id: 'library-debating',
    title: 'Library & Debating Club',
    icon: 'menu_book',
    description:
      'Quiet reading hall with Bangla & English collections paired with weekly parliamentary debate and cultural workshops.',
    schedule: 'Sun – Thu • 8:30 AM – 4:00 PM (Debate: Thu 2:00 PM)',
    location: 'Central Library Hall, Room 104',
    coordinator: 'Language & Debate Mentors',
  },
];

export function buildTeacherSchedule(subject: string): ScheduleSlot[] {
  const cleanSubject = subject.trim() || 'Subject Specialist';
  return [
    {
      day: 'Sunday',
      time: '08:30 – 09:15 AM',
      detail: `Class 9 (Sec A) • ${cleanSubject} • Room 204`,
    },
    {
      day: 'Monday',
      time: '09:20 – 10:05 AM',
      detail: `Class 10 (Science) • ${cleanSubject} • Room 302`,
    },
    {
      day: 'Tuesday',
      time: '11:00 – 11:45 AM',
      detail: `Class 8 (Sec B) • ${cleanSubject} • Room 108`,
    },
    {
      day: 'Wednesday',
      time: '12:00 – 12:45 PM',
      detail: `Class 10 (Sec A) • ${cleanSubject} • Room 301`,
    },
    {
      day: 'Thursday',
      time: '01:15 – 02:00 PM',
      detail: 'SSC Mentoring & Lab • Faculty Room',
    },
  ];
}
