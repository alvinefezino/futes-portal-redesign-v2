export type Official = {
  role: string;
  name: string;
  photo: string;
  office: string;
  lead: string;
  body: string[];
  list?: string[];
  closing?: string;
};

// Add each officer here; the page at /officials/<key> is generated from it.
export const OFFICIALS: Record<string, Official> = {
  visitor: {
    role: "The Visitor",
    name: "His Excellency, Asiwaju Bola Ahmed Tinubu GCFR",
    photo: "/officials/visitor.jpg",
    office: "SHI floor, Senate Building Federal University of Technology and Environmental Sciences",
    lead: "Asiwaju Bola Ahmed Adekunle Tinubu GCFR (born 29 March 1952) is a Nigerian politician who is serving as the 16th and current President and Commander-in-chief of the Armed Forces of Federal Republic of Nigeria since 2023. He previously served as the governor of Lagos State from 1999 to 2007, and senator for Lagos West in the Third Republic.",
    body: [
      "Tinubu spent his early life in southwestern Nigeria and later moved to the United States where he studied accounting at Chicago State University. He returned to Nigeria in the 1980s and was employed by Mobil Nigeria as an accountant, before entering politics as a Lagos West senatorial candidate in 1992 under the banner of the Social Democratic Party. After the military dictator Sani Abacha dissolved the Senate in 1993, Tinubu went into exile and became an activist campaigning for the return of democracy as a part of the National Democratic Coalition movement.",
      "In the first post-transition Lagos State gubernatorial election, Tinubu won by a wide margin as a member of the Alliance for Democracy. Four years later, he won re-election to a second term. After leaving office in 2007, he played a key role in forming the All Progressives Congress in 2013. He won the presidential election in 2023.",
    ],
  },
  "pro-chancellor": {
    role: "The Pro-Chancellor",
    name: "Senator Binta Masi Garba",
    photo: "/officials/pro-chancellor.jpg",
    office: "Senate Block, Futesi",
    lead: "Distinguished Senator Binta Masi Garba is a politician, a businesswoman, a philanthropist, an administrator, and a gender equity advocate.",
    body: [
      "Senator Binta Masi Garba is a native of Bazza - a town in the Michika Local Government Area of Adamawa State. She exemplifies perseverance, courage and hope while maintaining its unique style and rhythm. She is the first female state Chairperson of a registered major political party in Nigeria (the All Progressives Congress, Adamawa State Chapter). She has broken several glass ceilings for her gender. Senator Binta served in the Federal House of Representatives thrice between 1999 and 2011. She is the first and only politician in Nigeria to represent two different Federal constituencies of two different states: (1999-2007, Kaduna South, Kaduna State and 2007-2011, Madagali / Michika, Adamawa State). Senator Binta was the only female delegate from Adamawa State to the National Conference in 2014.",
      "She attended Army Children School, New Cantonment D, Hayin Banki, Kaduna between 1975 and 1981. She earned HND in Marketing from the Kaduna Polytechnic, and attended J.F Kennedy School of Government, Harvard University (USA). She has attended several conferences and workshops all over the globe. She has held and chaired several Committees in the Upper Chamber which include Chairman Senate Committee on Tertiary Education and TETFUND, other Committees she Chaired while in the Green Chambers were: Infrastructure Development Committee on Appropriations, Anti- Corruption Ethics and National Value.",
      "Senator Binta Garba was at a time Vice President Commonwealth Women Parliamentarians (African Region) Inter- Parliamentary Relations.",
      "Before joining the political fray, she has always had that deep sense of commitment to empower, improve and uplift the living conditions of her people, especially the under-privileged and the disadvantaged. She has to her name, quality accomplishments recorded in all directions across the spectrum of human endeavors that positively impact on the lives of the people of her constituency, through a wide range of people-oriented initiatives in: Education, healthcare, youth empowerment and employment, provision of portable water, rural electrification, agriculture, and humanitarian services. She has indeed, unleashed irreversible transformation across all the local governments and the wards that made up her constituency. In 2022, she served as Chairman of the Board of National Inland Water Ways (NIWA). She was also a Board member of Nigeria Ports Authority (NPA) between 2020 and 2021. Between 2015 and 2019, she served as Senator representing Adamawa North. A woman of many first positive references, Senator Binta Masi Garba, was the only female Senator from the North in the 8th Senate. Distinguished Senator Binta Masi Garba is blessed with a wonderful family.",
    ],
  },
  "joyce-ogunyemi": {
    role: "The Council Member",
    name: "Dr. Joyce Ogunyemi",
    photo: "/officials/joyce-ogunyemi.jpg",
    office: "Senate Building",
    lead: "Dr. Joyce Ogunyemi holds a doctorate in Higher Education Leadership, specialising in increasing access to higher education.",
    body: [
      "With an extensive and impactful career, she has made significant contributions to education, international development, environmental conservation, and human rights advocacy. Her work spans diverse global contexts, including Ireland, the United Kingdom, Nigeria, Rwanda, and the United States.",
      "Throughout her career, she has served in various roles, including Consultant, Researcher, Program Coordinator, Advocacy Officer, Curriculum Facilitator, and Academic Tutor. Her experience includes a remarkable five-year tenure as a Math tutor in a Manchester male prison, contributing to transformative education within correctional facilities. Currently, she serves as a Dissertation Advisor at Gwynedd Mercy University in Philadelphia, having previously held the role of Programme Evaluation Assessor. Her most recent work also includes teaching Math and Art of Thinking at the Houston Independent School District in Texas.",
      "Dr. Joyce’s early career in the not-for-profit sector was driven by her passion for education and advocacy. She implemented data-driven strategies to support targeted populations, ensuring meaningful and impactful learning opportunities. As the Coordinator of a start-up human rights organization, she successfully collaborated with local and international partners, engaged with governments, and secured vital grants to advance human rights causes.",
      "Her proven ability to cultivate positive relationships with stakeholders and influence policy underscores her commitment to creating lasting change in education and social justice.",
    ],
  },
  "joseph-sanya": {
    role: "The Council Member",
    name: "Prof. Joseph Olurotimi Sanya",
    photo: "/officials/joseph-sanya.jpg",
    office: "Senate Building",
    lead: "Prof. Joseph Olurotimi Sanya was born seven decades ago at Iyin Ekiti, Ekiti State.",
    body: [
      "He attended All Saints Primary School and proceeded to Eyemote Comprehensive High School, Iyin Ekiti (1973-76). Bagged his first degree in Medicine (MB.BCH) from the University of Calabar (1983). Deployed for Youth Service in Imo State (1983/84). Started his medical career as a Medical Officer at State Specialist Hospital, Ikere Ekiti in the old Ondo State in 1985. Rose through the ranks to become Chief Medical Officer/Chief Medical Director. Retired voluntarily in January, 2007 and went fully into academics.",
      "He got a Masters degree in Human Physiology at the then University of Ife, now Obafemi Awolowo University, Ile Ife (2003). Bagged his PhD degree in Human Physiology from the University of Ilorin, Kwara State (2010). Started as a Senior Lecturer at Afe Babalola University, Ado Ekiti in 2011, rose to the post of professor and was the pioneer Provost of the College of Medicine and Health Sciences of the institution for nine of the eleven years of his sojourn there. He graduated four sets of doctors, several sets of other health sciences graduates, before voluntarily stepping aside as Provost in 2021.",
      "He was conferred with the prestigious National Productivity Order of Merits (NPOM) Award by the Federal government in 2012 and Ekiti State Merit Award and Honours Roll the following year, among other numerous awards. He's a minister of the Gospel and has been a radio evangelist for more than twenty-five years, where he anchors the programs “Back To The Bible” and its vernacular version “Pada Si Bibeli” (in Ekiti dialect). He is married to Bimbo and blessed with children and grandchildren.",
    ],
  },
  "dahiru-ruma": {
    role: "The Council Member",
    name: "Alhaji Dahiru Abdullahi Ruma",
    photo: "/officials/dahiru-ruma.jpg",
    office: "Senate Building",
    lead: "Alhaji Dahiru Abdullahi Ruma was born over six decades ago in Katsina State.",
    body: [
      "He attended Ruma Primary School, Ruma from 1969 to 1975, under the Katsina Local Education Authority. He also holds a General Certificate of Education (GCE). Dahiru Ruma attended the Hassan Usman Katsina Polytechnic, where he trained as a Builder and Quantity Surveyor.",
      "He has acquired substantial experience in Water Resource Management having worked with the following Governmental agencies before his retirement:",
    ],
    list: [
      "Kaduna State Water Board (1981)",
      "Katsina State Water Board (1987)",
      "Ministry of Water Resources, Katsina State (2000 - 2016)",
    ],
  },
  "vice-chancellor": {
    role: "The Vice-Chancellor",
    name: "Prof. James Olugbenga ARIBISALA, FNSE; FAEng",
    photo: "/officials/vice-chancellor.jpg",
    office: "SHI floor, Senate Building Federal University of Technology and Environmental Sciences",
    lead: "Professor James Olugbenga Aribisala is a Doctor of Philosophy, Professor of Civil Engineering (Water Resources and Environmental Engineering).",
    body: [
      "Professor James Olugbenga Aribisala was born in Ikoyi Ekiti, Ikole local government, Ekiti State. He attended the University of Ilorin, Ilorin, Kwara State from 1980 to 1985 and graduated with Second Class Upper Division and from 1987 to 1989 for M.Eng. Degree programme. He was at Aalborg University Denmark and University of Benin for Ph.D. programme from 1991 to 1992 and 1994 to 2000, respectively. He was registered by the Council for the Regulation of Engineering in Nigeria (COREN) in 1995, Nigerian Society of Engineers as member in 1994 and became a Fellow in 2004, Fellow of Nigerian Institution of Water Engineers in 2012, Fellow of the Institute of Public Administration in Nigeria in 2013 and Fellow of Nigerian Academy of Engineering, 2023. He started his career as an Engineer at Ondo State Ministry of Works, Akure in March, 1987 and later joined the services of Ondo State University now Ekiti State University as a Graduate Assistant in October 1987. He rose through the ranks and became a Professor of Civil Engineering with specialization in Water and Environmental Engineering in 2007. He was a consultant on DFID sponsored rural road projects in 2004, African Development Bank sponsored road projects in 2010, Coordinating Consultant to Ekiti State Government on 42 Road projects between 2007 and 2010, and also Federal Government of Nigeria Projects and some Universities (both Federal and States). Also, he served as consultant to Lower Niger River Basin Authority, Ilorin, Kwara State on Irrigation Projects and Ondo State Government on Road Project.",
      "He had held many positions in the University system, which include among others: Sub-Dean, Faculty of Engineering, 1995 to 1996; Head, Department of Civil Engineering, 1998 to 2000 and 2010 to 2011; Dean, Faculty of Engineering 1999 to 2001 and 2007 to 2009; Dean, School of Postgraduate Studies, 2009 to 2012; Chairman Committee of Deans and Provost, 2010 to 2012; Deputy Vice Chancellor (Academic), 2012 to 2014 and Member, Ekiti State University Governing Council, 2009 to 2014. He was the Chairman of the Technical Committee on Private Public Partnership (PPP) at Ekiti State University. He was a member of the PPP Committee also at Bamidele Olumilua University of Education, Science and Technology, Ikere Ekiti.",
      "He has won many laurels and awards for his outstanding performances and contributions to University Community and Professional Associations. These include among others: Icons Award, University of Kent, United Kingdom (Awarded by all Nigerian Students at University of Kent) in 2010. Presidential merit award of the Nigerian Society of Engineers in 2018, Presidential Award, Nigerian Institution of Civil Engineers in 2010; Best Consultant of the Year (Awarded by Nigerian Institute of Builders) in 2011; Distinguished Leadership Award by Academic Staff Union of Secondary Schools, Ekiti State Chapter, Ado-Ekiti in 2013 and Award for Selfless Service by Rotary Club of Ado-Ekiti in 2014. He was awarded the Most Outstanding Lecturer, University of Benin in 2006/2007 and Most Outstanding Lecturer at Faculty of Engineering, Ekiti State University (2024).",
      "He had served the Nigerian Society of Engineers (NSE) as Chief Examiner (2001-2009), Foundation Chairman of the Nigerian Institution of Water Engineers, 2011 and Chairman of NSE Ado Ekiti Branch, 1999 to 2001. He is a member of the Technical Committee of the NSE and the Chairman of the Journal Sub Committee. He had served as a member of the Presidential Visitation Panel to Federal University, Lokoja in 2021, won Mashav Research grant on irrigation utilized at CINADCO, Israel, 2003; ETF grant in 2009; European Union grant utilized in Aalborg University, Denmark, 1991-1992 and Highland Fellowship on leadership at Abingdon, Virginia, USA, 2008.",
      "He had served as External Examiner for Ph.D. at University of Witwatersrand, South Africa 2010, Pan African University, 2022 and several Nigerian Universities. He served as an Assessor for the Times Higher Education Global Academic Reputation Survey (2025). He was an Assessor for National Research Foundation, Pretoria, South Africa (2025). He has supervised Ph.D. and M.Eng. theses. He served as the President of Ifaki Grammar School Old Students Association from 2018 to 2022.",
      "His pioneering work of one dimensional flow in unsaturated zones of the soil using Green Element Method became a global breakthrough that has now been extended to 2 and 3 dimensions by other researchers. He is happily married to Pastor Evelyn Aribisala and the marriage is blessed with children.",
    ],
  },
  "registrar": {
    role: "The Registrar",
    name: "Mr. Oluwole Olalere Dada – ACIS",
    photo: "/officials/registrar.jpg",
    office: "Registrar's office, Senate Bloc",
    lead: "Mr. Oluwole Olalere Dada is an experienced, consummate higher education administrator, with a rich array of experiences in Federal, State and Private Universities. He holds B.Sc. Microbiology (Second Class Upper Division) and a Master of Information Science from the University of Ibadan. He is a member of several Professional Associations and has attended conferences both locally and internationally and, through these has helped developed an extensive network of professional mentors and colleagues across the Nigerian University system.",
    body: [
      "His career as a University administrator, started at Osun State University, Osogbo as an Assistant Registrar. He rose through the ranks and was appointed a Deputy Registrar in 2017. He was on sabbatical at Bowen University, Iwo between May 2017 and April 2018. Through a competitive and rigorous exercise open to eligible candidates from all Nigerian Universities, Mr. Dada competed as an external candidate with all eligible internal and external candidates and was among the only three appointed as Deputy Registrar by the premier University, the University of Ibadan in October 2018.",
      "Over the span of 29 years postgraduation career, the last 18 of which is in University system, he has worked in major Divisions of the Registry and left indelible marks. His dedication, selflessness, thoroughness and competence has seen him being preferred to work with Council and Management Committees.",
      "He has also been appointed Consultant to some University for the appointment of senior University Administrators and has delivered papers both locally and nationally. He has devoted a lot of time in recent times to mentoring young administrators across the spectrum of the Nigerian University System. Mr. Dada’s experience in University administration is diverse and his understanding of the system is deep.",
      "His passion for administration is innate and his career choices were neither accidental nor a last resort but deliberate. Across the spectrum of social relationships, Mr. Dada speaks with uncommon degree of candour. He is very confident but not conceited. He is imbued with a towering sense of responsibility even without supervision. He is a self-motivated, sociable, unassuming, apparently healthy, physically strong and intellectually sound person. He is current and updates his knowledge and professional competences through active involvement in the activities of the Association of Nigerian University Professional Administrators (ANUPA) and through participation in relevant refresher courses both in Nigeria and abroad. He is a happy family man with a deep sense of conviction and blessed with children.",
    ],
  },
  "bursar": {
    role: "The Bursar",
    name: "Mrs. Adeniyi Rachael Ajayi",
    photo: "/officials/bursar.jpg",
    office: "Senate Block, Futesi",
    lead: "Mrs. Adeniyi Rachael Ajayi is a seasoned accountant with over 16 years of experience. Mrs Ajayi is a Fellow of the Association of National Accountants of Nigeria (ANAN), a Member of the Chartered Institute of Taxation of Nigeria (CITN), and a Member of the Chartered Institute of Commerce and Industry of Nigeria (CICIN).",
    body: [
      "She began her professional journey as an Accountant II at the Forestry Research Institute under the Federal Ministry of Environment, where she rose to the rank of Principal Accountant. In 2016, she joined FUOYE as a Chief Accountant and was promoted to Deputy Bursar in 2022.",
      "Mrs Ajayi has held several key positions, including:",
    ],
    list: ["Officer in Charge of Treasury, Salary, and Final Accounts at the Federal College of Forestry Mechanisation, Afaka, Kaduna", "Acting College Bursar during a study leave period", "Head of Treasury Unit, Final Accounts, Expenditure Control, Accounting Services Division, and Auxiliary Unit at FUOYE", "Financial Controller, FUOYE College of Medicine"],
    closing: "Beyond her professional achievements, she is a dedicated wife and mother who enjoys reading, travelling, and effective communication.",
  },
  "university-librarian": {
    role: "The University Librarian",
    name: "Prof. Isaac Oluwadare BUSAYO",
    photo: "/officials/university-librarian.jpg",
    office: "Senate Block, Futesi",
    lead: "Prof. Isaac Oluwadare BUSAYO, hails from Ogotun-Ekiti, in Ekiti South West Local Government Area of Ekiti State, where he was born on 10th December, 1961.",
    body: [
      "For his post-secondary education, he attended Ahmadu Bello University Zaria and the University of Ibadan, Ibadan respectively. He holds a Diploma in Library Science, ABU, Zaria (1987), a Bachelor’s Degree in Guidance and Counseling (1996), Master in Library and Information Studies (2001) and PhD in Media Resources Management (2016), all from the University of Ibadan.",
      "Prof. Busayo started his Librarianship career as a Library Officer at the then University of Ado Ekiti (UNAD), now Ekiti State University, Ado-Ekiti from October, 1987. He rose through the rank and file to become an Assistant Chief Library Officer in 2002 and Librarian 1 in 2005. He was appointed by the Federal Polytechnic, Ado-Ekiti as a Principal Librarian in 2006. He relocated to The University of Education Ikere-Ekiti (TUNEDIK) as a Senior Librarian and Ag. University Librarian in October 2008. In like manner, the Federal University of Agriculture Abeokuta appointed him in October, 2009 as a Principal Librarian and Head, Technical Services Department, from where he transferred his service to Federal University Oye-Ekiti with effect from September, 2013 as a Principal Librarian and Head, Technical Services Department. He became Deputy University Librarian in October, 2017; later, Deputy University Librarian and Head of Ikole Campus Libraries from January–September, 2020; and thereafter, he was appointed as University Librarian, from October, 2020, until his current appointment as the pioneer University Librarian, Federal University of Technology and Environmental Sciences, Iyin-Ekiti (FUTESI).",
      "Isaac Oluwadare Busayo became a Professor in October, 2023, after fulfilling the due academic processes. He has published extensively in the field of Library and Information Science, in both Local and International Journals of Librarianship and he has contributed significantly to the frontiers of knowledge, with about fifty publications to his credit. He is happily married to Mrs Iyabode Dupe Busayo, an Administrator, and the marriage is blessed with children and grandchildren.",
    ],
  },
};
