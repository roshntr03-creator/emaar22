import { Employee, AttendanceStatus, AttendanceLog, AICommandResponse, User } from '../types';
import { getFormattedDate, getCurrentTime } from '../utils/dateUtils';
import { GoogleGenAI, Type } from '@google/genai';

const initialEmployees: Omit<Employee, 'status'>[] = [
  { id: 1, name: 'علي محمد', position: 'مهندس برمجيات', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/id/1005/200/200', email: 'ali.m@example.com' },
  { id: 2, name: 'فاطمة الزهراء', position: 'مديرة مشروع', department: 'الإدارة', avatarUrl: 'https://picsum.photos/id/1011/200/200', email: 'fatima.z@example.com' },
  { id: 3, name: 'خالد عبدالله', position: 'مصمم واجهات', department: 'التصميم', avatarUrl: 'https://picsum.photos/id/1025/200/200', email: 'khaled.a@example.com' },
  { id: 4, name: 'سارة إبراهيم', position: 'محللة بيانات', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/id/1012/200/200', email: 'sara.i@example.com' },
  { id: 5, name: 'يوسف حسن', position: 'مسؤول تسويق', department: 'التسويق', avatarUrl: 'https://picsum.photos/id/1027/200/200', email: 'youssef.h@example.com' },
  { id: 6, name: 'نور أحمد', position: 'مهندسة جودة', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/id/1013/200/200', email: 'nour.a@example.com' },
  { id: 7, name: 'عمر ياسر', position: 'مدير موارد بشرية', department: 'الموارد البشرية', avatarUrl: 'https://picsum.photos/id/1028/200/200', email: 'omar.y@example.com' },
  { id: 8, name: 'Aasif Hussain Kazi', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/8/200/200', email: 'aasif.hussain.kazi@example.com' },
  { id: 9, name: 'Abbas Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/9/200/200', email: 'abbas.ali@example.com' },
  { id: 10, name: 'Abdul Hafeez Muhammad Sharif', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/10/200/200', email: 'abdul.hafeez.muhammad.sharif@example.com' },
  { id: 11, name: 'Abdul Karim', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/11/200/200', email: 'abdul.karim@example.com' },
  { id: 12, name: 'Abu Hamza', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/12/200/200', email: 'abu.hamza@example.com' },
  { id: 13, name: 'Adil Ali Bhati', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/13/200/200', email: 'adil.ali.bhati@example.com' },
  { id: 14, name: 'Akhthar Ali Luhar', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/14/200/200', email: 'akhthar.ali.luhar@example.com' },
  { id: 15, name: 'Ali Said Bakhtiar Gul', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/15/200/200', email: 'ali.said.bakhtiar.gul@example.com' },
  { id: 16, name: 'Amar Singh Budhi Ram Singh', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/16/200/200', email: 'amar.singh.budhi.ram.singh@example.com' },
  { id: 17, name: 'Anisur Rahman', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/17/200/200', email: 'anisur.rahman@example.com' },
  { id: 18, name: 'Arslan Fareed Fareed Ullah', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/18/200/200', email: 'arslan.fareed.fareed.ullah@example.com' },
  { id: 19, name: 'Asif Iqbal - Satti', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/19/200/200', email: 'asif.iqbal.-.satti@example.com' },
  { id: 20, name: 'Bal Bahadur', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/20/200/200', email: 'bal.bahadur@example.com' },
  { id: 21, name: 'ليلى يوسف', position: 'محللة مالية', department: 'المالية', avatarUrl: 'https://picsum.photos/seed/21/200/200', email: 'laila.y@example.com' },
  { id: 22, name: 'أحمد حسن', position: 'مهندس شبكات', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/seed/22/200/200', email: 'ahmed.h@example.com' },
  { id: 23, name: 'منى سعيد', position: 'منسقة مشاريع', department: 'الإدارة', avatarUrl: 'https://picsum.photos/seed/23/200/200', email: 'mona.s@example.com' },
  { id: 24, name: 'طارق علي', position: 'مطور تطبيقات جوال', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/seed/24/200/200', email: 'tarek.a@example.com' },
  { id: 25, name: 'سلمى عادل', position: 'اخصائية تسويق رقمي', department: 'التسويق', avatarUrl: 'https://picsum.photos/seed/25/200/200', email: 'salma.a@example.com' },
  { id: 26, name: 'كريم محمود', position: 'مصمم جرافيك', department: 'التصميم', avatarUrl: 'https://picsum.photos/seed/26/200/200', email: 'karim.m@example.com' },
  { id: 27, name: 'هدى جمال', position: 'مسؤولة علاقات عامة', department: 'التسويق', avatarUrl: 'https://picsum.photos/seed/27/200/200', email: 'hoda.g@example.com' },
  { id: 28, name: 'رامي فريد', position: 'مدير منتج', department: 'الإدارة', avatarUrl: 'https://picsum.photos/seed/28/200/200', email: 'rami.f@example.com' },
  { id: 29, name: 'داليا شوقي', position: 'محللة أعمال', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/seed/29/200/200', email: 'dalia.s@example.com' },
  { id: 30, name: 'فريد كمال', position: 'مسؤول دعم فني', department: 'التكنولوجيا', avatarUrl: 'https://picsum.photos/seed/30/200/200', email: 'farid.k@example.com' },
  { id: 31, name: 'Bhim Bahadur Oli', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/31/200/200', email: 'bhim.bahadur.oli@example.com' },
  { id: 32, name: 'Billal Hossain', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/32/200/200', email: 'billal.hossain@example.com' },
  { id: 33, name: 'Bipul Shariful Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/33/200/200', email: 'bipul.shariful.islam@example.com' },
  { id: 34, name: 'Dip Raj Rai', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/34/200/200', email: 'dip.raj.rai@example.com' },
  { id: 35, name: 'Faisal Mahmood Dilawar Hussain', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/35/200/200', email: 'faisal.mahmood.dilawar.hussain@example.com' },
  { id: 36, name: 'Farooq Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/36/200/200', email: 'farooq.ali@example.com' },
  { id: 37, name: 'Fazalelahi Mohammadibrahim', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/37/200/200', email: 'fazalelahi.mohammadibrahim@example.com' },
  { id: 38, name: 'Himel Mia', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/38/200/200', email: 'himel.mia@example.com' },
  { id: 39, name: 'Ishtiaq Hussain Ghulam Hussain', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/39/200/200', email: 'ishtiaq.hussain.ghulam.hussain@example.com' },
  { id: 40, name: 'Jahidur Rahman', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/40/200/200', email: 'jahidur.rahman@example.com' },
  { id: 41, name: 'Jhuna Lal Rajbanshi', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/41/200/200', email: 'jhuna.lal.rajbanshi@example.com' },
  { id: 42, name: 'Kapesar Ray', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/42/200/200', email: 'kapesar.ray@example.com' },
  { id: 43, name: 'Mahesh Kumar Meena', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/43/200/200', email: 'mahesh.kumar.meena@example.com' },
  { id: 44, name: 'Md Abdul Jabbar', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/44/200/200', email: 'md.abdul.jabbar@example.com' },
  { id: 45, name: 'Md Abdus - Salam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/45/200/200', email: 'md.abdus.-.salam@example.com' },
  { id: 46, name: 'Md Abu Hasan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/46/200/200', email: 'md.abu.hasan@example.com' },
  { id: 47, name: 'Md Abu Salam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/47/200/200', email: 'md.abu.salam@example.com' },
  { id: 48, name: 'Md Akash - Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/48/200/200', email: 'md.akash.-.ali@example.com' },
  { id: 49, name: 'Md Alamgir Hosen', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/49/200/200', email: 'md.alamgir.hosen@example.com' },
  { id: 50, name: 'Md Alauddin Gazi', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/50/200/200', email: 'md.alauddin.gazi@example.com' },
  { id: 51, name: 'Md Arafat Hossen', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/51/200/200', email: 'md.arafat.hossen@example.com' },
  { id: 52, name: 'Md Asif Sharif', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/52/200/200', email: 'md.asif.sharif@example.com' },
  { id: 53, name: 'Md Atikul Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/53/200/200', email: 'md.atikul.islam@example.com' },
  { id: 54, name: 'Md Ekrar Ahmad', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/54/200/200', email: 'md.ekrar.ahmad@example.com' },
  { id: 55, name: 'Md Kabir Hossan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/55/200/200', email: 'md.kabir.hossan@example.com' },
  { id: 56, name: 'Md Mijan Uddin', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/56/200/200', email: 'md.mijan.uddin@example.com' },
  { id: 57, name: 'Md Nayem Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/57/200/200', email: 'md.nayem.islam@example.com' },
  { id: 58, name: 'Md Rabiul - Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/58/200/200', email: 'md.rabiul.-.islam@example.com' },
  { id: 59, name: 'Md Rakib Md Emam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/59/200/200', email: 'md.rakib.md.emam@example.com' },
  { id: 60, name: 'Md Rassel Sheikh', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/60/200/200', email: 'md.rassel.sheikh@example.com' },
  { id: 61, name: 'Md Razaul Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/61/200/200', email: 'md.razaul.islam@example.com' },
  { id: 62, name: 'Md Sabur Ali Shaike', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/62/200/200', email: 'md.sabur.ali.shaike@example.com' },
  { id: 63, name: 'Md Sujon Mia', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/63/200/200', email: 'md.sujon.mia@example.com' },
  { id: 64, name: 'Md Zahirul Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/64/200/200', email: 'md.zahirul.islam@example.com' },
  { id: 65, name: 'Mohammad Alal Miah', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/65/200/200', email: 'mohammad.alal.miah@example.com' },
  { id: 66, name: 'Mohammad Shabbir Sheikh', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/66/200/200', email: 'mohammad.shabbir.sheikh@example.com' },
  { id: 67, name: 'Mohammed Amin - Kazi', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/67/200/200', email: 'mohammed.amin.-.kazi@example.com' },
  { id: 68, name: 'Mohammed Farook', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/68/200/200', email: 'mohammed.farook@example.com' },
  { id: 69, name: 'Mohammed Farooq Lal', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/69/200/200', email: 'mohammed.farooq.lal@example.com' },
  { id: 70, name: 'Mohammed Hanif Shahzad Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/70/200/200', email: 'mohammed.hanif.shahzad.ali@example.com' },
  { id: 71, name: 'Mohammed Imran Mustak', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/71/200/200', email: 'mohammed.imran.mustak@example.com' },
  { id: 72, name: 'Mohammed Sakil Mohammed Iqbal', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/72/200/200', email: 'mohammed.sakil.mohammed.iqbal@example.com' },
  { id: 73, name: 'Mohan Bahadur Balampaki', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/73/200/200', email: 'mohan.bahadur.balampaki@example.com' },
  { id: 74, name: 'Mohd Kaif', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/74/200/200', email: 'mohd.kaif@example.com' },
  { id: 75, name: 'Mudassar Naeem Muhammad Akhtar', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/75/200/200', email: 'mudassar.naeem.muhammad.akhtar@example.com' },
  { id: 76, name: 'Muhammad Adeel Muhammad Akhtar', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/76/200/200', email: 'muhammad.adeel.muhammad.akhtar@example.com' },
  { id: 77, name: 'Muhammad Hanif Ghulam Haider', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/77/200/200', email: 'muhammad.hanif.ghulam.haider@example.com' },
  { id: 78, name: 'Muhammad Iqbal Said Khan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/78/200/200', email: 'muhammad.iqbal.said.khan@example.com' },
  { id: 79, name: 'Mustafa Nawab Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/79/200/200', email: 'mustafa.nawab.ali@example.com' },
  { id: 80, name: 'Mustakbhai Mastubhai Shaikh', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/80/200/200', email: 'mustakbhai.mastubhai.shaikh@example.com' },
  { id: 81, name: 'Noor Muhammad Muhammad Ramzan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/81/200/200', email: 'noor.muhammad.muhammad.ramzan@example.com' },
  { id: 82, name: 'Prameshwar Chaudhary Prameshwar', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/82/200/200', email: 'prameshwar.chaudhary.prameshwar@example.com' },
  { id: 83, name: 'Rajendra Prasad Sohan Ram', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/83/200/200', email: 'rajendra.prasad.sohan.ram@example.com' },
  { id: 84, name: 'Rashid Khan Mohammad', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/84/200/200', email: 'rashid.khan.mohammad@example.com' },
  { id: 85, name: 'Rasib Khan Munsif Khan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/85/200/200', email: 'rasib.khan.munsif.khan@example.com' },
  { id: 86, name: 'Sabir Alisher', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/86/200/200', email: 'sabir.alisher@example.com' },
  { id: 87, name: 'Sadique Imam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/87/200/200', email: 'sadique.imam@example.com' },
  { id: 88, name: 'Safiqul Islam Bashir Ullah', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/88/200/200', email: 'safiqul.islam.bashir.ullah@example.com' },
  { id: 89, name: 'Sarif Khan Ahmad Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/89/200/200', email: 'sarif.khan.ahmad.ali@example.com' },
  { id: 90, name: 'Shamim Ahmed', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/90/200/200', email: 'shamim.ahmed@example.com' },
  { id: 91, name: 'Shofiqul Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/91/200/200', email: 'shofiqul.islam@example.com' },
  { id: 92, name: 'Sopequr - - Rahman', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/92/200/200', email: 'sopequr.-.-.rahman@example.com' },
  { id: 93, name: 'Sumon Bepari', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/93/200/200', email: 'sumon.bepari@example.com' },
  { id: 94, name: 'Susil Budha', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/94/200/200', email: 'susil.budha@example.com' },
  { id: 95, name: 'Tajul Islam', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/95/200/200', email: 'tajul.islam@example.com' },
  { id: 96, name: 'Takdir Pun Magar', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/96/200/200', email: 'takdir.pun.magar@example.com' },
  { id: 97, name: 'Tarek Hossan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/97/200/200', email: 'tarek.hossan@example.com' },
  { id: 98, name: 'Tauheed Mustafa Mustafa', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/98/200/200', email: 'tauheed.mustafa.mustafa@example.com' },
  { id: 99, name: 'Upendra Kumar Ray Laxmi', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/99/200/200', email: 'upendra.kumar.ray.laxmi@example.com' },
  { id: 100, name: 'Vasid Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/100/200/200', email: 'vasid.ali@example.com' },
  { id: 101, name: 'Wajid Ali Muhammad Ashiq', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/101/200/200', email: 'wajid.ali.muhammad.ashiq@example.com' },
  { id: 102, name: 'Waqar Masood Khalid Masood', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/102/200/200', email: 'waqar.masood.khalid.masood@example.com' },
  { id: 103, name: 'Shehad Ibrahim Alekkady', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/103/200/200', email: 'shehad.ibrahim.alekkady@example.com' },
  { id: 104, name: 'Ali Akbar Shahul Hameed Ramla Beevi', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/104/200/200', email: 'ali.akbar.shahul.hameed.ramla.beevi@example.com' },
  { id: 105, name: 'Ahmad Ali Amjad Ali', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/105/200/200', email: 'ahmad.ali.amjad.ali@example.com' },
  { id: 106, name: 'Naufal Hussain Abdul Khader', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/106/200/200', email: 'naufal.hussain.abdul.khader@example.com' },
  { id: 107, name: 'Sahil Meghwar Vashoo Mal', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/107/200/200', email: 'sahil.meghwar.vashoo.mal@example.com' },
  { id: 108, name: 'Mahmmad Safik Kunhi Hassan', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/108/200/200', email: 'mahmmad.safik.kunhi.hassan@example.com' },
  { id: 109, name: 'Inam Ullah Najeeb Ullah', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/109/200/200', email: 'inam.ullah.najeeb.ullah@example.com' },
  { id: 110, name: 'Mohammed Rafeeque Parakundil', position: 'موظف', department: 'عام', avatarUrl: 'https://picsum.photos/seed/110/200/200', email: 'mohammed.rafeeque.parakundil@example.com' },
];

const DB_KEYS = {
    EMPLOYEES: 'employees',
    ATTENDANCE_LOG: 'attendanceLog',
    SESSION: 'user_session',
    API_KEY: 'gemini_api_key'
};

const SIMULATED_DELAY = 500; // ms

// --- Helper Functions ---
const getFromStorage = <T>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            return defaultValue;
        }
    }
    return defaultValue;
};

const saveToStorage = <T>(key: string, value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
};

const simulateApiCall = <T>(data: T): Promise<T> => {
    return new Promise(resolve => {
        setTimeout(() => resolve(data), SIMULATED_DELAY);
    });
};


// --- API Service ---
const api = {
    async initializeData() {
        if (!localStorage.getItem(DB_KEYS.EMPLOYEES)) {
            saveToStorage(DB_KEYS.EMPLOYEES, initialEmployees);
        }
        if (!localStorage.getItem(DB_KEYS.ATTENDANCE_LOG)) {
            saveToStorage(DB_KEYS.ATTENDANCE_LOG, {});
        }
    },

    async login(email: string, pass: string): Promise<User> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email.toLowerCase() === 'admin@example.com' && pass === 'password') {
                    const user: User = { id: 'admin123', name: 'Admin', email: 'admin@example.com' };
                    saveToStorage(DB_KEYS.SESSION, user);
                    resolve(user);
                } else {
                    reject(new Error('INVALID_CREDENTIALS'));
                }
            }, SIMULATED_DELAY);
        });
    },

    async logout(): Promise<void> {
        localStorage.removeItem(DB_KEYS.SESSION);
        return simulateApiCall(undefined);
    },

    async checkSession(): Promise<User | null> {
        const user = getFromStorage<User | null>(DB_KEYS.SESSION, null);
        return simulateApiCall(user);
    },

    async getEmployees(): Promise<Employee[]> {
        const employees = getFromStorage<Employee[]>(DB_KEYS.EMPLOYEES, initialEmployees);
        return simulateApiCall(employees);
    },

    async getAttendanceLog(): Promise<AttendanceLog> {
        const log = getFromStorage<AttendanceLog>(DB_KEYS.ATTENDANCE_LOG, {});
        return simulateApiCall(log);
    },
    
    async getApiKey(): Promise<string> {
        const key = getFromStorage<string>(DB_KEYS.API_KEY, '');
        return simulateApiCall(key);
    },

    async saveApiKey(apiKey: string): Promise<void> {
        saveToStorage(DB_KEYS.API_KEY, apiKey);
        return simulateApiCall(undefined);
    },

    async updateAttendance(date: Date, employeeId: number, status: AttendanceStatus, timeField?: 'checkInTime' | 'checkOutTime'): Promise<AttendanceLog> {
        const log = getFromStorage<AttendanceLog>(DB_KEYS.ATTENDANCE_LOG, {});
        const formattedDate = getFormattedDate(date);

        const newLog = { ...log };
        const dateLog = newLog[formattedDate] ? { ...newLog[formattedDate] } : {};
        const employeeRecord = dateLog[employeeId] ? { ...dateLog[employeeId] } : { status: AttendanceStatus.ABSENT };
  
        employeeRecord.status = status;
        if (timeField) {
          employeeRecord[timeField] = getCurrentTime();
        }
        if (timeField === 'checkInTime' || status !== AttendanceStatus.PRESENT) {
          delete employeeRecord.checkOutTime;
        }
        
        dateLog[employeeId] = employeeRecord;
        newLog[formattedDate] = dateLog;
        
        saveToStorage(DB_KEYS.ATTENDANCE_LOG, newLog);
        return simulateApiCall(newLog);
    },

    async saveEmployee(employeeData: Omit<Employee, 'id' | 'avatarUrl'> & { id?: number }): Promise<Employee[]> {
        let employees = await this.getEmployees();
        if (employeeData.id) { // Editing
            employees = employees.map(e => e.id === employeeData.id ? { ...e, ...employeeData } : e);
        } else { // Adding
            const newEmployee: Employee = {
                ...employeeData,
                id: Date.now(),
                avatarUrl: `https://picsum.photos/seed/${Date.now()}/200/200`,
            };
            employees = [...employees, newEmployee];
        }
        saveToStorage(DB_KEYS.EMPLOYEES, employees);
        return simulateApiCall(employees);
    },

    async deleteEmployee(employeeId: number): Promise<{ updatedEmployees: Employee[], updatedLog: AttendanceLog }> {
        let employees = await this.getEmployees();
        let log = await this.getAttendanceLog();
        
        const updatedEmployees = employees.filter(emp => emp.id !== employeeId);
        
        Object.keys(log).forEach(date => {
            delete log[date][employeeId];
        });

        saveToStorage(DB_KEYS.EMPLOYEES, updatedEmployees);
        saveToStorage(DB_KEYS.ATTENDANCE_LOG, log);
        
        return simulateApiCall({ updatedEmployees, updatedLog: log });
    },
    
    async importEmployeesFromText(text: string): Promise<Employee[]> {
        const employees = await this.getEmployees();
        const existingNames = new Set(employees.map(e => e.name.toLowerCase()));
        const importedNames = new Set<string>();

        const isLikelyName = (nameText: string): boolean => {
            if (nameText.length < 4) return false;
            return /[a-zA-Z]{2,}/.test(nameText);
        }
        
        const lines = text.split('\n');
        lines.forEach(line => {
            const trimmedLine = line.trim();
            const match = trimmedLine.match(/^\d*\s*([a-zA-Z\s.-]+)/);

            if (match && match[1]) {
                let name = match[1].trim();
                name = name.replace(/\s+OT$/i, '').trim();

                if (isLikelyName(name)) {
                const capitalizedName = name.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                importedNames.add(capitalizedName);
                }
            }
        });

        const newEmployees: Employee[] = [];
        importedNames.forEach(name => {
            if (!existingNames.has(name.toLowerCase())) {
                newEmployees.push({
                    id: Date.now() + Math.random(),
                    name,
                    email: `${name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z0-9.]/g, '')}@example.com`,
                    position: 'موظف', department: 'عام',
                    avatarUrl: `https://picsum.photos/seed/${Date.now() + Math.random()}/200/200`,
                });
                existingNames.add(name.toLowerCase());
            }
        });

        if (newEmployees.length > 0) {
            const updatedEmployeeList = [...employees, ...newEmployees];
            saveToStorage(DB_KEYS.EMPLOYEES, updatedEmployeeList);
            return simulateApiCall(updatedEmployeeList);
        }
        return simulateApiCall(employees);
    },

    async callAiAssistant(command: string, date: Date, employees: Employee[], getStatusFn: (id: number) => AttendanceStatus, lng: string): Promise<AICommandResponse> {
        const apiKey = await this.getApiKey();
        if (!apiKey) {
            return {
                action: 'error',
                payload: { text: 'Gemini API key is not configured. Please set it in the settings.' }
            };
        }
        
        const ai = new GoogleGenAI({ apiKey });
    
        const departments = [...new Set(employees.map(e => e.department))];
        const formattedDate = getFormattedDate(date);
    
        const statusTranslations: { [lang: string]: { [key in AttendanceStatus]: string } } = {
            ar: {
                [AttendanceStatus.PRESENT]: 'حاضر',
                [AttendanceStatus.ABSENT]: 'غائب',
                [AttendanceStatus.ON_LEAVE]: 'إجازة',
            },
            en: {
                [AttendanceStatus.PRESENT]: 'Present',
                [AttendanceStatus.ABSENT]: 'Absent',
                [AttendanceStatus.ON_LEAVE]: 'On Leave',
            }
        };
    
        const t = (key: AttendanceStatus) => statusTranslations[lng]?.[key] || key;
        const possibleStatusValues = `"${t(AttendanceStatus.PRESENT)}", "${t(AttendanceStatus.ABSENT)}", "${t(AttendanceStatus.ON_LEAVE)}"`;
    
        const systemInstruction = lng === 'ar' ? `أنت مساعد ذكي لنظام حضور الموظفين.
        - مهمتك هي تفسير أوامر المستخدم باللغة العربية وترجمتها إلى كائن JSON منظم.
        - يعمل المستخدم على بيانات تاريخ: ${formattedDate}.
        - يجب عليك تحليل الأمر لتحديد الإجراء الصحيح.
        - قم بالرد فقط بكائن JSON يطابق المخطط المحدد.
        - الإجراءات الممكنة هي 'filter', 'search', 'answer', 'error'.
        - 'filter': لتحديث معايير التصفية.
        - 'search': لضبط مصطلح البحث.
        - 'answer': لتقديم إجابة نصية مباشرة على سؤال (مثل 'كم عدد...').
        - إذا كان الأمر غير واضح، استخدم 'error'.
        - قيم الحالة الممكنة هي: ${possibleStatusValues}.
        - الأقسام الممكنة هي: ${departments.join(', ')}.
        - إذا طلب المستخدم التصفية حسب قسم أو حالة غير موجودة، استخدم 'error'.
        - إذا طلب المستخدم شيئًا لا يتعلق بقائمة الموظفين، استخدم 'error'.
        ` : `You are an intelligent assistant for an employee attendance system.
        - Your task is to interpret user commands in English and translate them into a structured JSON object.
        - You are operating on the data for the date: ${formattedDate}.
        - You must analyze the command to determine the correct action.
        - Respond ONLY with a JSON object matching the schema.
        - Actions can be 'filter', 'search', 'answer', or 'error'.
        - 'filter': to update filter criteria.
        - 'search': to set the search term.
        - 'answer': to provide a direct text response to a question (e.g., 'how many...').
        - If the command is unclear, use 'error'.
        - Possible status values are: ${possibleStatusValues}.
        - Possible department values are: ${departments.join(', ')}.
        - If a user asks to filter by a department or status that does not exist, use the 'error' action.
        - If user asks for something not related to the employee list, use the 'error' action.
        `;

        const requestPayload = {
            model: "gemini-2.5-flash",
            contents: `User command: "${command}"\n\nSample employee data for context (today's status): ${JSON.stringify(employees.slice(0, 5).map(e => ({...e, status: t(getStatusFn(e.id))})))}`,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        action: { type: Type.STRING, description: 'The action to perform: "filter", "search", "answer", "error".' },
                        payload: {
                            type: Type.OBJECT,
                            properties: {
                                searchTerm: { type: Type.STRING },
                                status: { type: Type.STRING },
                                department: { type: Type.STRING },
                                text: { type: Type.STRING },
                            },
                        },
                    },
                },
            },
        };
    
        const response = await ai.models.generateContent(requestPayload);
        const resultText = response.text.trim();
        return JSON.parse(resultText) as AICommandResponse;
    }
};

api.initializeData();

export default api;