// data/en_100_outline.js
// Trọn vẹn 50 bài Tiếng Anh cho người Việt (CEFR A1 -> B2, đời sống hằng ngày & công việc)
// Đầy đủ liên tục từ Bài 1 đến Bài 50, mỗi bài có bộ từ vựng, câu ghép, hội thoại, đọc hiểu & trắc nghiệm riêng

(function () {
  const STAGES = [
    { min: 1, max: 10, stage: 1, level: "CEFR A1 · Chặng 1: Phát âm & Giao tiếp nền tảng" },
    { min: 11, max: 20, stage: 2, level: "CEFR A1–A2 · Chặng 2: Sinh hoạt & Giao tiếp hằng ngày" },
    { min: 21, max: 30, stage: 3, level: "CEFR A2 · Chặng 3: Đời sống, Dịch vụ & Khởi đầu công sở" },
    { min: 31, max: 40, stage: 4, level: "CEFR A2–B1 · Chặng 4: Công việc công ty, Dự án & Khách hàng" },
    { min: 41, max: 50, stage: 5, level: "CEFR B1–B2 · Chặng 5: Đàm phán, Quản trị & Chuyên sâu" }
  ];

  function getStageInfo(id) {
    return STAGES.find((s) => id >= s.min && id <= s.max) || STAGES[STAGES.length - 1];
  }

  const CORE_EN = [
    [1, "Greetings, Politeness & Basic Check-in", "Chào hỏi thân thiện, cảm ơn lịch sự và hỏi thăm hằng ngày",
      [["Hello", "/həˈləʊ/", "Xin chào", "Nhấn trọng âm âm tiết thứ hai '/ləʊ/'."],
       ["Thank you", "/ˈθæŋk juː/", "Cảm ơn bạn", "Đặt đầu lưỡi giữa hai hàm răng khi đọc '/θ/'."],
       ["Please", "/pliːz/", "Làm ơn / Vui lòng", "Âm '/iː/' kéo dài, âm cuối '/z/' rung thanh quản."],
       ["Good morning", "/ɡʊd ˈmɔːnɪŋ/", "Chào buổi sáng", "Nhấn '/mɔː/' ở 'morning'."],
       ["Goodbye", "/ˌɡʊdˈbaɪ/", "Tạm biệt", "Trọng âm chính rơi vào '/baɪ/'."],
       ["How are you?", "/haʊ ɑː juː/", "Bạn khỏe không?", "Nối âm tự nhiên, hạ giọng nhẹ ở cuối câu."]],
      "Good morning, + [Name].  |  How are you today?",
      "Dùng 'Good morning' buổi sáng và 'How are you?' để hỏi thăm sức khỏe.",
      ["Good", "morning,", "Anna.", "How", "are", "you?"], "Good morning, Anna. How are you?", "Chào buổi sáng, Anna. Bạn khỏe không?",
      "Good morning, Anna! How are you today?", "/ɡʊd ˈmɔːnɪŋ ˈænə haʊ ɑː juː təˈdeɪ/", "Chào buổi sáng, Anna! Hôm nay bạn khỏe không?",
      "I am doing well, thank you. And you?", "/aɪ æm ˈduːɪŋ wel θæŋk juː ænd juː/", "Mình vẫn ổn, cảm ơn bạn. Còn bạn thì sao?",
      "Great, thanks! See you later, goodbye.", "/ɡreɪt θæŋks siː juː ˈleɪtə ˌɡʊdˈbaɪ/", "Tuyệt, cảm ơn! Hẹn gặp sau nhé, tạm biệt.",
      "Starting the Day Politely", "At the office entrance each morning, Minh greets his teammates with a smile and says good morning. A polite thank you and a quick check-in help start the day on a positive note.",
      "Sáng nào ở cửa văn phòng, Minh cũng chào đồng nghiệp bằng nụ cười và lời chào buổi sáng.",
      "How does Minh greet teammates at the entrance?", ["With a smile and good morning", "Without saying anything", "By leaving early"], 0,
      "hello", "Câu 'Thank you very much' dùng để làm gì?", ["Cảm ơn chân thành", "Hỏi đường đi", "Đặt phòng khách sạn"], 0],

    [2, "Name, Nationality & Job Roles", "Tự giới thiệu tên, quốc tịch và công việc hiện tại",
      [["Name", "/neɪm/", "Tên", "Nguyên âm đôi '/eɪ/' rõ ràng, âm cuối '/m/' mím môi."],
       ["Vietnamese", "/ˌviːetnəˈmiːz/", "Người Việt / Tiếng Việt", "Trọng âm rơi vào âm tiết cuối '/miːz/'."],
       ["Chinese", "/ˌtʃaɪˈniːz/", "Người Trung / Tiếng Trung", "Bắt đầu bằng âm bật hơi nhẹ '/tʃ/'."],
       ["Student", "/ˈstjuːdənt/", "Sinh viên / Học viên", "Nhấn âm đầu '/stjuː/'."],
       ["Colleague", "/ˈkɒliːɡ/", "Đồng nghiệp", "Nhấn âm đầu '/kɒl/'."],
       ["Nice to meet you", "/naɪs tuː miːt juː/", "Rất vui được gặp bạn", "Dùng ngay khi làm quen lần đầu."]],
      "My name is + [Name].  |  I am a/an + [Role].",
      "Dùng 'My name is...' để nêu tên và 'I am...' để giới thiệu vai trò.",
      ["My", "name", "is", "Linh.", "Nice", "to", "meet", "you."], "My name is Linh. Nice to meet you.", "Tên mình là Linh. Rất vui được gặp bạn.",
      "Hi, my name is Wei. I am from China.", "/haɪ maɪ neɪm ɪz weɪ aɪ æm frɒm ˈtʃaɪnə/", "Chào, tên mình là Wei. Mình đến từ Trung Quốc.",
      "Nice to meet you, Wei! I am Linh, a marketing colleague.", "/naɪs tuː miːt juː weɪ aɪ æm lɪŋ ə ˈmɑːkɪtɪŋ ˈkɒliːɡ/", "Rất vui được gặp Wei! Mình là Linh, đồng nghiệp phòng Marketing.",
      "Glad to meet you too, Linh. Are you Vietnamese?", "/ɡlæd tuː miːt juː tuː lɪŋ ɑː juː ˌviːetnəˈmiːz/", "Rất vui được biết Linh nữa. Bạn là người Việt Nam à?",
      "Welcoming New Team Members", "Linh works at a regional trading firm. This week she meets two new colleagues and introduces her role clearly so everyone can collaborate smoothly.",
      "Linh làm việc tại một công ty thương mại khu vực và giới thiệu rõ vai trò của mình.",
      "Where does Linh work?", ["At a regional trading firm", "At a train station", "At a bookstore"], 0,
      "colleague", "Từ 'colleague' có nghĩa là gì?", ["Đồng nghiệp", "Khách sạn", "Bữa trưa"], 0],

    [3, "Numbers, Prices & Simple Ordering", "Số đếm, hỏi giá tiền và gọi món/mua đồ cơ bản",
      [["Price", "/praɪs/", "Giá cả", "Nguyên âm đôi '/aɪ/', âm cuối '/s/'."],
       ["Coffee", "/ˈkɒfi/", "Cà phê", "Nhấn âm đầu '/kɒf/'."],
       ["How much", "/haʊ mʌtʃ/", "Bao nhiêu (giá tiền)", "Dùng 'How much is this?' để hỏi giá."],
       ["Order", "/ˈɔːdə/", "Đặt hàng / Gọi món", "Nhấn âm đầu '/ɔː/'."],
       ["Discount", "/ˈdɪskaʊnt/", "Giảm giá / Chiết khấu", "Nhấn âm tiết đầu '/dɪs/'."],
       ["Receipt", "/rɪˈsiːt/", "Hóa đơn", "Âm 'p' câm, đọc là '/rɪˈsiːt/'."]],
      "How much is + [Item]?  |  I would like + [Quantity + Item].",
      "Dùng 'How much is...' cho danh từ số ít và 'I would like...' để gọi đồ lịch sự.",
      ["I", "would", "like", "two", "cups", "of", "coffee."], "I would like two cups of coffee.", "Tôi muốn gọi hai ly cà phê.",
      "Excuse me, how much is this iced coffee?", "/ɪkˈskjuːz miː haʊ mʌtʃ ɪz ðɪs aɪst ˈkɒfi/", "Xin lỗi, ly cà phê đá này giá bao nhiêu?",
      "It is three dollars, or five dollars for two cups.", "/ɪt ɪz θriː ˈdɒləz ɔː faɪv ˈdɒləz fɔː tuː kʌps/", "3 đô la một ly, hoặc 5 đô la hai ly ạ.",
      "I will take two cups and keep the receipt, please.", "/aɪ wɪl teɪk tuː kʌps ænd kiːp ðə rɪˈsiːt pliːz/", "Mình lấy hai ly và giữ hóa đơn nhé.",
      "Picking Up Morning Drinks", "Before a client call, David stops by a cafe near the office. He checks the price, orders two coffees, and asks for a receipt for expense tracking.",
      "Trước cuộc gọi với khách, David ghé quán cà phê gần văn phòng, xem giá và xin hóa đơn.",
      "Why does David ask for a receipt?", ["For expense tracking", "To return the cups", "To book a flight"], 0,
      "order", "Mẫu câu 'How much is this?' dùng để làm gì?", ["Hỏi giá món đồ này", "Hỏi đường tới sân bay", "Chào tạm biệt"], 0],

    [4, "Days, Dates & Daily Schedules", "Nói thứ ngày tháng, giờ giấc và lịch làm việc/học tập",
      [["Schedule", "/ˈʃedjuːl/", "Lịch trình", "Nhấn âm đầu '/ʃed/'."],
       ["Wednesday", "/ˈwenzdeɪ/", "Thứ Tư", "Nhấn âm đầu '/wenz/'."],
       ["Morning", "/ˈmɔːnɪŋ/", "Buổi sáng", "Nhấn '/mɔː/', kết thúc bằng '/ɪŋ/'."],
       ["Meeting", "/ˈmiːtɪŋ/", "Cuộc họp", "Nguyên âm dài '/iː/'."],
       ["Tomorrow", "/təˈmɒrəʊ/", "Ngày mai", "Nhấn âm tiết thứ hai '/mɒr/'."],
       ["On time", "/ɒn taɪm/", "Đúng giờ", "Dùng khi đến hoặc nộp bài đúng hạn."]],
      "We have a + [Event] + on + [Day] + at + [Time].",
      "Dùng 'on' trước ngày/thứ và 'at' trước giờ cụ thể.",
      ["The", "team", "meeting", "starts", "at", "nine", "a.m."], "The team meeting starts at nine a.m.", "Cuộc họp nhóm bắt đầu lúc 9 giờ sáng.",
      "What day is our weekly check-in meeting?", "/wɒt deɪ ɪz ˈaʊə ˈwiːkli tʃekɪn ˈmiːtɪŋ/", "Cuộc họp cập nhật hằng tuần của mình vào thứ mấy?",
      "It is on Wednesday morning at nine thirty.", "/ɪt ɪz ɒn ˈwenzdeɪ ˈmɔːnɪŋ æt naɪn ˈθɜːti/", "Vào sáng thứ Tư lúc 9 giờ 30.",
      "Got it, I will block my schedule tomorrow.", "/ɡɒt ɪt aɪ wɪl blɒk maɪ ˈʃedjuːl təˈmɒrəʊ/", "Rõ rồi, mình sẽ giữ lịch trống ngày mai.",
      "Planning a Busy Week", "Every Sunday evening, Hoa reviews her schedule for the week. Checking meeting times early helps her arrive on time and avoid double bookings.",
      "Tối Chủ nhật nào Hoa cũng rà lại lịch trình tuần mới để đến đúng giờ.",
      "When does Hoa review her weekly schedule?", ["Every Sunday evening", "Every Friday night", "Only on holidays"], 0,
      "schedule", "Giới từ nào đứng trước mốc giờ cụ thể như 'nine a.m.'?", ["at", "on", "under"], 0],

    [5, "Family, Home & Weekend Life", "Giới thiệu gia đình, nơi ở và hoạt động cuối tuần",
      [["Family", "/ˈfæməli/", "Gia đình", "Nhấn âm đầu '/fæm/'."],
       ["Parents", "/ˈpeərənts/", "Bố mẹ / Phụ huynh", "Nhấn âm đầu '/peə/'."],
       ["Apartment", "/əˈpɑːtmənt/", "Căn hộ", "Nhấn âm tiết thứ hai '/pɑːt/'."],
       ["Weekend", "/ˌwiːkˈend/", "Cuối tuần", "Nhấn âm thứ hai '/end/'."],
       ["Visit", "/ˈvɪzɪt/", "Thăm / Ghé thăm", "Nhấn âm đầu '/vɪz/'."],
       ["Cook", "/kʊk/", "Nấu ăn", "Nguyên âm ngắn '/ʊ/'."]],
      "I live in + [Place]  |  On weekends, I + [Activity].",
      "Dùng 'live in' cho thành phố/căn hộ và 'on weekends' cho thói quen cuối tuần.",
      ["I", "visit", "my", "parents", "every", "weekend."], "I visit my parents every weekend.", "Cuối tuần nào mình cũng về thăm bố mẹ.",
      "Do you live near the city center?", "/duː juː lɪv nɪə ðə ˈsɪti ˈsentə/", "Bạn có sống gần trung tâm thành phố không?",
      "Yes, my apartment is ten minutes away by bus.", "/jes maɪ əˈpɑːtmənt ɪz ten ˈmɪnɪts əˈweɪ baɪ bʌs/", "Có, căn hộ của mình cách đây 10 phút đi xe buýt.",
      "What do you usually cook at home on weekends?", "/wɒt duː juː ˈjuːʒəli kʊk æt həʊm ɒn ˌwiːkˈends/", "Cuối tuần ở nhà bạn thường nấu món gì?",
      "Relaxing at Home with Family", "After a busy workweek, Phong enjoys cooking simple meals at home. On Sundays he calls his parents and plans a short family dinner.",
      "Sau tuần làm việc bận rộn, Phong thích nấu các bữa ăn đơn giản ở nhà.",
      "What does Phong do after a busy workweek?", ["Cooks simple meals at home", "Moves to another country", "Cancels all meetings"], 0,
      "family", "Từ 'parents' có nghĩa là gì?", ["Bố mẹ", "Đồng nghiệp", "Khách hàng"], 0]
  ];

  const EXTENDED_EN_6_TO_50 = [
    [6, "Food, Taste & Restaurant Etiquette", "menu", "/ˈmenjuː/", "Thực đơn", "delicious", "/dɪˈlɪʃəs/", "Ngon miệng", "spicy", "/ˈspaɪsi/", "Cay", "bill", "/bɪl/", "Hóa đơn tính tiền", "Could I see the menu, please?", "Cho mình xem thực đơn nhé.", "The grilled fish tastes fresh and delicious.", "Cá nướng vị tươi và rất ngon.", "Ordering Lunch with a Teammate", "At lunch break, Mai asks for a mild dish and shares a side salad.", "What does Mai ask for at lunch?", ["A mild dish", "Extra spicy chili", "Three desserts"], 0, "menu"],
    [7, "Directions, Landmarks & Getting Around", "corner", "/ˈkɔːnə/", "Góc phố", "straight", "/streɪt/", "Thẳng", "block", "/blɒk/", "Dãy nhà", "station", "/ˈsteɪʃn/", "Nhà ga / Trạm", "Go straight for two blocks and turn left.", "Đi thẳng hai dãy nhà rồi rẽ trái.", "The bank is right on the corner.", "Ngân hàng nằm ngay góc phố.", "Finding the Client Office", "Ken walks from the station following clear directions to reach the meeting room.", "How does Ken find the office?", ["Following clear directions", "Taking a boat", "Guessing randomly"], 0, "corner"],
    [8, "Commuting, Transit & Ride-hailing", "commute", "/kəˈmjuːt/", "Đi lại hằng ngày", "subway", "/ˈsʌbweɪ/", "Tàu điện ngầm", "delay", "/dɪˈleɪ/", "Trì hoãn", "fare", "/feə/", "Giá vé / Cước xe", "My morning commute takes about twenty minutes.", "Quãng đường đi làm sáng của tôi mất khoảng 20 phút.", "The subway avoids heavy traffic delays.", "Tàu điện ngầm tránh được cảnh kẹt xe chậm trễ.", "Smart Daily Commuting", "Using transit apps helps workers pick faster routes during rush hour.", "How do transit apps help workers?", ["Pick faster routes", "Skip work", "Print paper maps"], 0, "commute"],
    [9, "Weather, Seasons & Work Outfits", "forecast", "/ˈfɔːkɑːst/", "Dự báo thời tiết", "rainy", "/ˈreɪni/", "Có mưa", "umbrella", "/ʌmˈbrelə/", "Chiếc ô", "jacket", "/ˈdʒækɪt/", "Áo khoác", "Check the weather forecast before heading out.", "Xem dự báo thời tiết trước khi ra ngoài nhé.", "Pack a light jacket for cool evenings.", "Mang theo áo khoác nhẹ cho buổi tối se lạnh.", "Dressing for Changing Weather", "Layered clothes make it easy to stay comfortable from morning to night.", "Why are layered clothes useful?", ["Stay comfortable all day", "Make bags heavier", "Avoid walking"], 0, "forecast"],
    [10, "Health, Symptoms & Taking Rest", "healthy", "/ˈhelθi/", "Khỏe mạnh", "rest", "/rest/", "Nghỉ ngơi", "medicine", "/ˈmedsn/", "Thuốc", "symptom", "/ˈsɪmptəm/", "Triệu chứng", "Take some rest and drink warm water.", "Nghỉ ngơi chút và uống nước ấm nhé.", "Mild symptoms improved after two days.", "Các triệu chứng nhẹ đỡ hơn sau hai ngày.", "Looking After Your Health", "Taking short breaks and sleeping enough helps prevent burnout.", "What helps prevent burnout?", ["Short breaks and enough sleep", "Skipping meals", "Working nonstop"], 0, "healthy"],
    [11, "Shopping, Prices & Bargaining", "bargain", "/ˈbɑːɡən/", "Món hời", "expensive", "/ɪkˈspensɪv/", "Đắt đỏ", "size", "/saɪz/", "Kích cỡ", "refund", "/ˈriːfʌnd/", "Hoàn tiền", "Do you have this shirt in a medium size?", "Bạn có áo này cỡ vừa không?", "This item is on sale at a fair price.", "Món này đang sale với mức giá hợp lý.", "Smart Shopping Habits", "Comparing prices across stores saves money on everyday items.", "How can shoppers save money?", ["Compare prices across stores", "Buy the first price", "Ignore return rules"], 0, "bargain"],
    [12, "Calls, Messages & Quick Updates", "message", "/ˈmesɪdʒ/", "Tin nhắn", "reply", "/rɪˈplaɪ/", "Trả lời", "voicemail", "/ˈvɔɪsmeɪl/", "Thư thoại", "available", "/əˈveɪləbl/", "Rảnh / Có thể liên lạc", "Send me a quick message when you arrive.", "Nhắn tin nhanh cho mình khi bạn tới nơi nhé.", "I will reply to your email before noon.", "Mình sẽ trả lời email của bạn trước buổi trưa.", "Clear Everyday Updates", "Short status messages keep teammates aligned without extra calls.", "Why do short messages help?", ["Keep teammates aligned", "Replace all planning", "Hide task status"], 0, "message"],
    [13, "Renting, Rooms & Living Space", "rent", "/rent/", "Thuê / Tiền thuê", "spacious", "/ˈspeɪʃəs/", "Rộng rãi", "utility", "/juːˈtɪləti/", "Tiện ích", "neighbor", "/ˈneɪbə/", "Hàng xóm", "The room is bright and quiet at night.", "Căn phòng sáng sủa và yên tĩnh vào ban đêm.", "Utilities are included in the monthly rent.", "Tiền điện nước đã gồm trong tiền thuê tháng.", "Choosing a Comfortable Home", "Checking noise levels and commute time matters before signing a lease.", "What should renters check before signing?", ["Noise levels and commute time", "Nothing at all", "Only wall paint"], 0, "rent"],
    [14, "Hobbies, Leisure & Weekends", "hobby", "/ˈhɒbi/", "Sở thích", "movie", "/ˈmuːvi/", "Bộ phim", "exercise", "/ˈeksəsaɪz/", "Tập thể dục", "relax", "/rɪˈlæks/", "Thư giãn", "Reading helps me unwind after long hours.", "Đọc sách giúp mình thả lỏng sau nhiều giờ làm việc.", "We plan to jog in the park on Saturday.", "Bọn mình định chạy bộ ở công viên vào thứ Bảy.", "Recharging After Work", "Enjoying hobbies outside work refreshes focus for the new week.", "What do hobbies outside work do?", ["Refresh focus for the new week", "Create extra stress", "Stop learning"], 0, "hobby"],
    [15, "Past Events & Personal Stories", "yesterday", "/ˈjestədeɪ/", "Hôm qua", "attended", "/əˈtendɪd/", "Đã tham dự", "memory", "/ˈmeməri/", "Kỷ niệm", "enjoyable", "/ɪnˈdʒɔɪəbl/", "Thú vị", "Yesterday afternoon we joined a workshop.", "Chiều hôm qua chúng tôi tham gia một buổi hội thảo.", "It was an enjoyable team lunch downtown.", "Đó là bữa trưa nhóm thú vị ở trung tâm.", "Sharing Weekly Highlights", "Talking about past experiences builds stronger rapport with coworkers.", "What does sharing experiences build?", ["Stronger rapport with coworkers", "More confusion", "Missed deadlines"], 0, "yesterday"],
    [16, "Planning Trips & Preparation", "prepare", "/prɪˈpeə/", "Chuẩn bị", "pack", "/pæk/", "Đóng gói", "ticket", "/ˈtɪkɪt/", "Vé", "destination", "/ˌdestɪˈneɪʃn/", "Điểm đến", "Pack your passport and charger the night before.", "Xếp hộ chiếu và bộ sạc từ tối hôm trước nhé.", "We booked train tickets early to save costs.", "Chúng tôi đặt vé tàu sớm để tiết kiệm chi phí.", "Smooth Travel Preparation", "A simple checklist prevents forgotten items on trip mornings.", "How does a checklist help?", ["Prevents forgotten items", "Delays departure", "Adds unnecessary steps"], 0, "prepare"],
    [17, "Asking for Help & Support", "support", "/səˈpɔːt/", "Hỗ trợ", "assist", "/əˈsɪst/", "Giúp đỡ", "appreciate", "/əˈpriːʃiːt/", "Trân trọng", "favor", "/ˈfeɪvə/", "Sự giúp đỡ", "Could you assist me with this slide deck?", "Bạn hỗ trợ mình phần slide này được không?", "I really appreciate your fast support today.", "Mình thực sự trân trọng sự hỗ trợ nhanh của bạn hôm nay.", "Helping Each Other Succeed", "Asking for help early saves time when facing a blocker.", "When should you ask for help?", ["Early when facing a blocker", "After missing the deadline", "Never"], 0, "support"],
    [18, "Questions & Clarifying Details", "question", "/ˈkwestʃn/", "Câu hỏi", "clarify", "/ˈklærəfaɪ/", "Làm rõ", "explain", "/ɪkˈspleɪn/", "Giải thích", "exact", "/ɪɡˈzækt/", "Chính xác", "Can you clarify the exact delivery date?", "Bạn làm rõ giúp ngày giao hàng chính xác được không?", "Let me explain how the new process works.", "Để mình giải thích quy trình mới hoạt động thế nào.", "Asking Clear Questions", "Confirming key details avoids misunderstandings in daily tasks.", "Why confirm key details?", ["Avoids misunderstandings", "Wastes everyone's time", "Hides information"], 0, "question"],
    [19, "Departments & Company Roles", "department", "/dɪˈpɑːtmənt/", "Phòng ban", "manager", "/ˈmænɪdʒə/", "Quản lý", "finance", "/ˈfaɪnæns/", "Tài chính", "handle", "/ˈhændl/", "Xử lý", "The finance team reviews monthly budgets.", "Đội Tài chính rà soát ngân sách hằng tháng.", "Sarah handles client onboarding in our company.", "Sarah phụ trách tiếp nhận khách hàng mới ở công ty.", "Knowing Who Does What", "Clear role ownership helps requests reach the right person.", "What helps requests reach the right person?", ["Clear role ownership", "Guessing titles", "Ignoring emails"], 0, "department"],
    [20, "Meetings & Punctuality", "agenda", "/əˈdʒendə/", "Chương trình họp", "punctual", "/ˈpʌŋktʃuəl/", "Đúng giờ", "room", "/ruːm/", "Phòng họp", "notes", "/nəʊts/", "Ghi chú", "Please share the meeting agenda in advance.", "Vui lòng gửi trước nội dung chương trình họp nhé.", "Being punctual shows respect for everyone's time.", "Đúng giờ thể hiện sự tôn trọng thời gian của mọi người.", "Running Focused Meetings", "Sharing an agenda and taking notes keeps meetings productive.", "What keeps meetings productive?", ["Sharing an agenda and taking notes", "Talking off-topic", "Starting late"], 0, "agenda"],
    [21, "Tasks & Progress Tracking", "progress", "/ˈprəʊɡres/", "Tiến độ", "deadline", "/ˈdedlaɪn/", "Hạn chót", "complete", "/kəmˈpliːt/", "Hoàn thành", "update", "/ˈʌpdeɪt/", "Cập nhật", "We are on track to complete the task today.", "Chúng ta đang đúng tiến độ để hoàn thành việc hôm nay.", "Please share a quick progress update before noon.", "Vui lòng gửi cập nhật tiến độ nhanh trước buổi trưa.", "Staying on Top of Deadlines", "Breaking tasks into small steps makes deadlines easier to meet.", "What makes deadlines easier to meet?", ["Breaking tasks into small steps", "Waiting until the last minute", "Skipping reviews"], 0, "progress"],
    [22, "Work Emails & Attachments", "attachment", "/əˈtætʃmənt/", "Tệp đính kèm", "confirm", "/kənˈfɜːm/", "Xác nhận", "draft", "/drɑːft/", "Bản nháp", "subject", "/ˈsʌbdʒɪkt/", "Chủ đề", "Please confirm receipt of the attached file.", "Vui lòng xác nhận đã nhận tệp đính kèm nhé.", "I added a clear subject line to the email.", "Mình đã ghi dòng tiêu đề rõ ràng cho email.", "Writing Effective Emails", "A clear subject line and brief summary help busy readers act fast.", "How does a clear subject line help?", ["Helps busy readers act fast", "Hides the main point", "Makes emails longer"], 0, "attachment"],
    [23, "Customer Care & Service", "customer", "/ˈkʌstəmə/", "Khách hàng", "service", "/ˈsɜːvɪs/", "Dịch vụ", "feedback", "/ˈfiːdbæk/", "Phản hồi", "resolve", "/rɪˈzɒlv/", "Giải quyết", "Good customer service builds lasting loyalty.", "Dịch vụ khách hàng tốt tạo sự gắn bó lâu dài.", "We resolved the issue within two hours.", "Chúng tôi đã xử lý vấn đề trong vòng hai tiếng.", "Listening to Customers", "Patient listening and quick follow-up turn complaints into trust.", "What turns complaints into trust?", ["Patient listening and quick follow-up", "Argue with the buyer", "Ignore messages"], 0, "customer"],
    [24, "Quotes, Terms & Contracts", "quote", "/kwəʊt/", "Báo giá", "contract", "/ˈkɒntrækt/", "Hợp đồng", "quantity", "/ˈkwɒntəti/", "Số lượng", "terms", "/tɜːmz/", "Điều khoản", "We sent an updated quote for five hundred units.", "Chúng tôi gửi báo giá cập nhật cho 500 đơn vị.", "Both sides reviewed the delivery terms carefully.", "Hai bên rà soát kỹ các điều khoản giao hàng.", "Clear Commercial Terms", "Confirming pricing, quantity, and terms prevents disputes later.", "Why confirm pricing and terms early?", ["Prevents disputes later", "Increases errors", "Delays signing"], 0, "quote"],
    [25, "Products & Quality Standards", "quality", "/ˈkwɒləti/", "Chất lượng", "feature", "/ˈfiːtʃə/", "Tính năng", "reliable", "/rɪˈlaɪəbl/", "Đáng tin cậy", "inspect", "/ɪnˈspekt/", "Kiểm tra chất lượng", "This product is reliable for daily office use.", "Sản phẩm này đáng tin cậy cho nhu cầu văn phòng hằng ngày.", "Our team inspects every batch before shipping.", "Đội ngũ kiểm tra từng lô hàng trước khi xuất kho.", "Quality That Lasts", "Consistent quality standards protect brand reputation over time.", "What does consistent quality protect?", ["Brand reputation over time", "Only short-term sales", "Storage space"], 0, "quality"],
    [26, "Project Milestones & Reporting", "milestone", "/ˈmaɪlstəʊn/", "Cột mốc dự án", "report", "/rɪˈpɔːt/", "Báo cáo", "risk", "/rɪsk/", "Rủi ro", "review", "/rɪˈvjuː/", "Rà soát", "We hit the second project milestone ahead of time.", "Chúng ta đạt cột mốc dự án thứ hai sớm hơn dự kiến.", "Let us review potential risks during Friday's sync.", "Mình rà soát rủi ro tiềm ẩn trong buổi họp thứ Sáu nhé.", "Tracking Project Health", "Regular milestone reviews keep stakeholders informed and aligned.", "What do milestone reviews do?", ["Keep stakeholders aligned", "Stop communication", "Ignore timelines"], 0, "milestone"],
    [27, "Cross-Team Collaboration", "collaborate", "/kəˈlæbəreɪt/", "Phối hợp", "align", "/əˈlaɪn/", "Đồng bộ", "share", "/ʃeə/", "Chia sẻ", "goal", "/ɡəʊl/", "Mục tiêu", "Sales and marketing align on monthly campaign goals.", "Kinh doanh và Marketing thống nhất mục tiêu chiến dịch tháng.", "Sharing context early helps everyone move faster.", "Chia sẻ bối cảnh sớm giúp mọi người đi nhanh hơn.", "Working Better Together", "Shared goals and open communication reduce friction across teams.", "What reduces friction across teams?", ["Shared goals and open communication", "Working in isolation", "Keeping secrets"], 0, "collaborate"],
    [28, "Business Calls & Rescheduling", "reschedule", "/ˌriːˈʃedjuːl/", "Đổi lịch hẹn", "confirm", "/kənˈfɜːm/", "Xác nhận", "calendar", "/ˈkælɪndə/", "Lịch", "follow up", "/ˈfɒləʊ ʌp/", "Theo dõi", "Could we reschedule our call to Thursday afternoon?", "Mình dời cuộc gọi sang chiều thứ Năm được không?", "I will send a calendar invite right after this call.", "Mình sẽ gửi lời mời lịch ngay sau cuộc gọi này.", "Polite Call Etiquette", "Giving notice early when rescheduling shows professionalism.", "What shows professionalism when rescheduling?", ["Giving notice early", "Not showing up", "Blaming others"], 0, "reschedule"],
    [29, "Time Management & Priorities", "priority", "/praɪˈɒrəti/", "Ưu tiên", "focus", "/ˈfəʊkəs/", "Tập trung", "plan", "/plæn/", "Kế hoạch", "efficient", "/ɪˈfɪʃnt/", "Hiệu quả", "Focus on high-priority tasks during peak hours.", "Tập trung vào việc ưu tiên cao trong khung giờ cao điểm.", "A clear daily plan keeps work steady and calm.", "Kế hoạch ngày rõ ràng giúp công việc đều đặn và bình tĩnh.", "Managing Your Day", "Prioritizing key tasks helps finish essential work on time.", "What does prioritizing key tasks help do?", ["Finish essential work on time", "Create more distractions", "Skip important goals"], 0, "priority"],
    [30, "Proposals & Decision Making", "proposal", "/prəˈpəʊzl/", "Đề xuất", "decide", "/dɪˈsaɪd/", "Quyết định", "option", "/ˈɒpʃn/", "Phương án", "agree", "/əˈɡriː/", "Đồng ý", "We compared two options before making a final decision.", "Chúng tôi so sánh hai phương án trước khi ra quyết định cuối.", "Everyone agreed on the new timeline after discussion.", "Mọi người thống nhất mốc thời gian mới sau khi thảo luận.", "Making Sound Decisions", "Backing proposals with clear facts supports smart choices.", "What supports smart decision-making?", ["Backing proposals with clear facts", "Guessing without data", "Rushing blindly"], 0, "proposal"],
    [31, "Root Causes & Problem Solving", "cause", "/kɔːz/", "Nguyên nhân", "solution", "/səˈluːʃn/", "Giải pháp", "troubleshoot", "/ˈtrʌblʃuːt/", "Khắc phục sự cố", "prevent", "/prɪˈvent/", "Phòng tránh", "Finding the root cause prevents the same issue later.", "Tìm nguyên nhân gốc giúp tránh lặp lại sự cố về sau.", "Our engineer proposed a practical solution today.", "Kỹ sư của chúng tôi đề xuất giải pháp thực tế hôm nay.", "Solving Problems Calmly", "Structured troubleshooting solves issues faster than guesswork.", "How does structured troubleshooting help?", ["Solves issues faster than guesswork", "Creates panic", "Ignores root causes"], 0, "cause"],
    [32, "Sharing Experience & Learning", "experience", "/ɪkˈspɪəriəns/", "Kinh nghiệm", "learn", "/lɜːn/", "Học hỏi", "tip", "/tɪp/", "Mẹo nhỏ", "practice", "/ˈpræktɪs/", "Luyện tập", "Practical experience grows when you reflect and share.", "Kinh nghiệm thực tế tăng lên khi bạn đúc kết và chia sẻ.", "Daily speaking practice builds confidence over time.", "Luyện nói mỗi ngày tạo sự tự tin theo thời gian.", "Learning on the Job", "Applying lessons from past projects improves future work.", "How does applying past lessons help?", ["Improves future work", "Repeats old mistakes", "Stops growth"], 0, "experience"],
    [33, "Data & Performance Review", "data", "/ˈdeɪtə/", "Dữ liệu", "growth", "/ɡrəʊθ/", "Tăng trưởng", "trend", "/trend/", "Xu hướng", "analyze", "/ˈænəlaɪz/", "Phân tích", "Sales data shows steady growth this quarter.", "Dữ liệu bán hàng cho thấy tăng trưởng đều quý này.", "We analyze weekly trends to guide next actions.", "Chúng tôi phân tích xu hướng tuần để định hướng bước tới.", "Reading Numbers Wisely", "Combining metrics with context leads to accurate insights.", "What leads to accurate insights?", ["Combining metrics with context", "Reading numbers out of context", "Ignoring trends"], 0, "data"],
    [34, "Market Research & User Needs", "market", "/ˈmɑːkɪt/", "Thị trường", "need", "/niːd/", "Nhu cầu", "survey", "/ˈsɜːveɪ/", "Khảo sát", "insight", "/ˈɪnsaɪt/", "Góc nhìn sâu", "Customer surveys reveal real needs in the market.", "Khảo sát khách hàng hé lộ nhu cầu thật trên thị trường.", "User insights shape better product improvements.", "Góc nhìn người dùng định hình cải tiến sản phẩm tốt hơn.", "Understanding Your Audience", "Listening to users helps teams build relevant solutions.", "How does listening to users help?", ["Helps build relevant solutions", "Wastes development effort", "Ignores real demand"], 0, "market"],
    [35, "Budgets & Cost Control", "budget", "/ˈbʌdʒɪt/", "Ngân sách", "cost", "/kɒst/", "Chi phí", "save", "/seɪv/", "Tiết kiệm", "expense", "/ɪkˈspens/", "Khoản chi", "Tracking expenses keeps the project within budget.", "Theo dõi chi tiêu giúp dự án nằm trong ngân sách.", "Smart planning saves unnecessary costs every month.", "Lập kế hoạch khéo léo tiết kiệm chi phí không cần thiết mỗi tháng.", "Managing Costs Wisely", "Reviewing costs regularly prevents unexpected overspending.", "What prevents unexpected overspending?", ["Reviewing costs regularly", "Spending without limits", "Ignoring receipts"], 0, "budget"],
    [36, "Onboarding & Company Rules", "policy", "/ˈpɒləsi/", "Chính sách", "train", "/treɪn/", "Đào tạo", "guide", "/ɡaɪd/", "Hướng dẫn", "follow", "/ˈfɒləʊ/", "Tuân thủ", "New hires complete an onboarding guide in week one.", "Nhân viên mới hoàn thành tài liệu hướng dẫn trong tuần đầu.", "Following workplace policies keeps everyone safe and aligned.", "Tuân thủ quy định nơi làm việc giúp mọi người an toàn và đồng bộ.", "Getting Started Right", "Clear onboarding helps new staff contribute with confidence.", "How does clear onboarding help?", ["Helps new staff contribute confidently", "Creates confusion", "Delays teamwork"], 0, "policy"],
    [37, "Cross-Cultural Communication", "culture", "/ˈkʌltʃə/", "Văn hóa", "respect", "/rɪˈspekt/", "Tôn trọng", "understand", "/ˌʌndəˈstænd/", "Hiểu", "bridge", "/brɪdʒ/", "Kết nối", "Mutual respect builds strong cross-cultural teamwork.", "Tôn trọng lẫn nhau tạo tinh thần làm việc đa văn hóa vững chắc.", "Clear language helps bridge cultural differences.", "Ngôn ngữ rõ ràng giúp thu hẹp khác biệt văn hóa.", "Communicating Across Cultures", "Patience and curiosity support smooth global collaboration.", "What supports smooth global collaboration?", ["Patience and curiosity", "Rigid assumptions", "Avoiding dialogue"], 0, "culture"],
    [38, "Goals & Quarterly Targets", "target", "/ˈtɑːɡɪt/", "Chỉ tiêu", "effort", "/ˈefət/", "Nỗ lực", "achieve", "/əˈtʃiːv/", "Đạt được", "commit", "/kəˈmɪt/", "Cam kết", "Steady effort helps the team achieve quarterly targets.", "Nỗ lực đều đặn giúp nhóm đạt chỉ tiêu theo quý.", "We broke the yearly goal into clear milestones.", "Chúng tôi chia mục tiêu năm thành các cột mốc rõ ràng.", "Turning Goals into Action", "Clear targets paired with steady action drive results.", "What drives results alongside clear targets?", ["Steady action", "Wishful thinking", "Lack of follow-through"], 0, "target"],
    [39, "Negotiation & Win-Win Deals", "negotiate", "/nɪˈɡəʊʃieɪt/", "Đàm phán", "agreement", "/əˈɡriːmənt/", "Thỏa thuận", "compromise", "/ˈkɒmprəmaɪz/", "Dung hòa", "value", "/ˈvæljuː/", "Giá trị", "Good negotiation focuses on long-term mutual value.", "Đàm phán tốt tập trung vào giá trị chung lâu dài.", "Both partners reached a fair agreement on delivery.", "Hai đối tác đạt thỏa thuận công bằng về giao hàng.", "Reaching Fair Agreements", "Listening to priorities helps create win-win outcomes.", "What helps create win-win outcomes?", ["Listening to each side's priorities", "Ignoring the other party", "Escalating conflict"], 0, "negotiate"],
    [40, "Summaries & Executive Updates", "summary", "/ˈsʌməri/", "Bản tóm tắt", "key point", "/kiː pɔɪnt/", "Ý chính", "outcome", "/ˈaʊtkʌm/", "Kết quả", "present", "/prɪˈzent/", "Trình bày", "A concise summary highlights key points in two minutes.", "Bản tóm tắt ngắn gọn làm nổi bật ý chính trong hai phút.", "She presented clear outcomes and next steps to leadership.", "Cô trình bày kết quả rõ ràng và bước tiếp theo cho lãnh đạo.", "Presenting with Clarity", "Structured summaries save time for busy decision-makers.", "How do structured summaries help?", ["Save time for decision-makers", "Hide important facts", "Add extra jargon"], 0, "summary"],
    [41, "Innovation & Process Improvement", "improve", "/ɪmˈpruːv/", "Cải tiến", "idea", "/aɪˈdɪə/", "Ý tưởng", "test", "/test/", "Thử nghiệm", "streamline", "/ˈstriːmlaɪn/", "Tinh gọn", "Small process improvements save hours every week.", "Cải tiến quy trình nhỏ tiết kiệm hàng giờ mỗi tuần.", "We tested the new workflow with a small group first.", "Chúng tôi thử nghiệm luồng làm việc mới với nhóm nhỏ trước.", "Continuous Improvement", "Testing ideas on a small scale reduces rollout risk.", "Why test ideas on a small scale first?", ["Reduces rollout risk", "Stops innovation", "Wastes resources"], 0, "improve"],
    [42, "Risk Management & Contingency", "contingency", "/kənˈtɪndʒənsi/", "Phương án dự phòng", "prepare", "/prɪˈpeə/", "Chuẩn bị", "alert", "/əˈlɜːt/", "Cảnh báo", "adapt", "/əˈdæpt/", "Thích ứng", "A contingency plan keeps operations steady during changes.", "Kế hoạch dự phòng giữ vận hành ổn định khi có biến động.", "Adapting quickly helps teams handle unexpected shifts.", "Thích ứng nhanh giúp đội ngũ xử lý thay đổi bất ngờ.", "Planning for the Unexpected", "Spot-checking risks early lets teams respond calmly.", "How does spotting risks early help?", ["Lets teams respond calmly", "Causes unnecessary panic", "Ignores change"], 0, "contingency"],
    [43, "Announcements & Confirmations", "announce", "/əˈnaʊns/", "Thông báo", "confirm", "/kənˈfɜːm/", "Xác nhận", "policy", "/ˈpɒləsi/", "Quy định", "notify", "/ˈnəʊtɪfaɪ/", "Thông báo tới", "Please confirm once you read the new policy.", "Vui lòng xác nhận sau khi đọc quy định mới nhé.", "HR notified everyone about the holiday schedule.", "Phòng Nhân sự thông báo cho mọi người lịch nghỉ lễ.", "Aligning Through Updates", "Timely confirmations ensure everyone gets critical news.", "What do timely confirmations ensure?", ["Everyone gets critical news", "Messages get lost", "Deadlines slip"], 0, "announce"],
    [44, "Productivity & Smart Tools", "productive", "/prəˈdʌktɪv/", "Năng suất", "tool", "/tuːl/", "Công cụ", "automate", "/ˈɔːtəmeɪt/", "Tự động hóa", "simplify", "/ˈsɪmplɪfaɪ/", "Đơn giản hóa", "Helpful tools simplify repetitive daily reporting.", "Công cụ hữu ích đơn giản hóa việc báo cáo lặp lại hằng ngày.", "Templates make routine emails faster and cleaner.", "Mẫu có sẵn giúp email thường nhật nhanh và gọn hơn.", "Working Smarter Daily", "Simplifying routine steps frees time for creative work.", "What does simplifying routine steps free time for?", ["Creative and high-value work", "More manual errors", "Extra meetings"], 0, "productive"],
    [45, "Building Lasting Partnerships", "partnership", "/ˈpɑːtnəʃɪp/", "Quan hệ đối tác", "trust", "/trʌst/", "Niềm tin", "commit", "/kəˈmɪt/", "Cam kết", "connect", "/kəˈnekt/", "Kết nối", "Trust and reliability anchor long-term partnerships.", "Niềm tin và sự đáng tin cậy neo giữ quan hệ đối tác lâu dài.", "Regular check-ins keep partnerships strong and active.", "Trao đổi định kỳ giữ quan hệ đối tác bền chặt và năng động.", "Growing Together", "Keeping promises builds lasting trust with partners.", "What builds lasting trust with partners?", ["Keeping promises consistently", "Making empty claims", "Ignoring follow-ups"], 0, "partnership"],
    [46, "Workplace Culture & Inclusion", "inclusive", "/ɪnˈkluːsɪv/", "Hòa nhập", "value", "/ˈvæljuː/", "Coi trọng", "listen", "/ˈlɪsn/", "Lắng nghe", "belong", "/bɪˈlɒŋ/", "Gắn kết", "An inclusive culture values every voice on the team.", "Văn hóa hòa nhập coi trọng mọi tiếng nói trong nhóm.", "Active listening helps coworkers feel heard and respected.", "Lắng nghe chủ động giúp đồng nghiệp cảm thấy được tôn trọng.", "Fostering Belonging", "Respecting diverse perspectives strengthens team unity.", "What strengthens team unity?", ["Respecting diverse perspectives", "Silencing new ideas", "Creating silos"], 0, "inclusive"],
    [47, "Clear & Structured Expression", "articulate", "/ɑːˈtɪkjuleɪt/", "Diễn đạt rõ ràng", "structure", "/ˈstrʌktʃə/", "Cấu trúc", "example", "/ɪɡˈzɑːmpl/", "Ví dụ", "concise", "/kənˈsaɪs/", "Ngắn gọn súc tích", "Clear structure makes complex ideas easy to follow.", "Cấu trúc rõ ràng giúp ý tưởng phức tạp dễ theo dõi.", "Using concrete examples clarifies abstract points.", "Dùng ví dụ cụ thể làm sáng tỏ các ý trừu tượng.", "Speaking with Structure", "State your main point first, then share supporting facts.", "What is a strong way to structure an explanation?", ["State the main point first, then supporting facts", "Hide the conclusion", "Speak without structure"], 0, "articulate"],
    [48, "Speaking Confidence & Fluency", "confident", "/ˈkɒnfɪdənt/", "Tự tin", "fluent", "/ˈfluːənt/", "Lưu loát", "speak up", "/spiːk ʌp/", "Mạnh dạn phát biểu", "steady", "/ˈstedi/", "Vững vàng", "Speaking up regularly builds real English confidence.", "Mạnh dạn lên tiếng thường xuyên tạo sự tự tin thật sự.", "Steady practice turns hesitant phrases into fluent speech.", "Luyện tập đều đặn biến câu còn ngập ngừng thành lời nói lưu loát.", "Growing Your Voice", "Progress comes from practicing consistently, not perfection.", "Where does steady speaking progress come from?", ["Consistent practice over time", "Waiting for perfection", "Avoiding conversations"], 0, "confident"],
    [49, "Everyday & Workplace Synthesis", "practical", "/ˈpræktɪkl/", "Thực tế", "adaptable", "/əˈdæptəbl/", "Linh hoạt thích ứng", "combine", "/kəmˈbaɪn/", "Kết hợp", "apply", "/əˈplaɪ/", "Áp dụng", "Combining daily phrases with work vocabulary boosts fluency.", "Kết hợp cụm từ đời sống với từ vựng công việc giúp nói trôi chảy hơn.", "Adapting language to real situations makes learning stick.", "Điều chỉnh cách nói theo ngữ cảnh thực tế giúp nhớ lâu hơn.", "Applying Skills in Context", "Using new phrases right away helps turn knowledge into habit.", "What turns new phrases into a habit?", ["Using them in real situations right away", "Only reading them once", "Forgetting to review"], 0, "practical"],
    [50, "50-Lesson Mastery & Real-World Use", "mastery", "/ˈmɑːstəri/", "Thành thạo", "progress", "/ˈprəʊɡres/", "Tiến bộ", "milestone", "/ˈmaɪlstəʊn/", "Cột mốc", "confident", "/ˈkɒnfɪdənt/", "Tự tin", "Completing fifty lessons marks a strong communication milestone.", "Hoàn thành 50 bài đánh dấu cột mốc giao tiếp vững vàng.", "You can now handle everyday chats and basic work updates.", "Giờ bạn có thể xử lý trò chuyện hằng ngày và cập nhật công việc cơ bản.", "Ready for Real Conversations", "Keep practicing with real audio and daily conversations to grow further.", "How can learners keep growing after Lesson 50?", ["Keep practicing with real audio and daily chats", "Stop studying completely", "Ignore speaking practice"], 0, "mastery"]
  ];

  function buildCore(row) {
    const [
      id, title, subtitle, vocabRaw, formula, explanation,
      tiles, answer, answerVi,
      d1En, d1Ipa, d1Vi, d2En, d2Ipa, d2Vi, d3En, d3Ipa, d3Vi,
      rTitle, rText, rVi, rQ, rOpts, rAnsIdx, dictWord, qText, qOpts, qAnsIdx
    ] = row;
    const info = getStageInfo(id);
    return {
      id,
      stage: info.stage,
      level: info.level,
      title: `Bài ${id}: ${title}`,
      subtitle,
      prereq: id === 1 ? "Bài mở đầu cho người Việt mất gốc tiếng Anh" : `Hoàn thành Bài ${id - 1}`,
      vocab: vocabRaw.map(([word, ipa, meaning, tip]) => ({ word, ipa, pinyin: ipa, meaning, tip })),
      grammar: { formula, explanation, tiles, answer, vi: answerVi },
      dialogue: [
        { speaker: "Speaker A", target: d1En, ipa: d1Ipa, pinyin: d1Ipa, vi: d1Vi },
        { speaker: "Speaker B", target: d2En, ipa: d2Ipa, pinyin: d2Ipa, vi: d2Vi },
        { speaker: "Speaker A", target: d3En, ipa: d3Ipa, pinyin: d3Ipa, vi: d3Vi }
      ],
      reading: { title: rTitle, text: rText, vi: rVi, question: rQ, options: rOpts, correctIndex: rAnsIdx },
      dictationTarget: dictWord,
      quiz: { question: qText, options: qOpts, correctIndex: qAnsIdx }
    };
  }

  function buildExt(row) {
    const [
      id, title, w1, p1, m1, w2, p2, m2, w3, p3, m3, w4, p4, m4,
      s1En, s1Vi, s2En, s2Vi, rTitle, rText, rVi, rQ, rOpts, rAnsIdx, dictWord
    ] = row;
    const info = getStageInfo(id);
    const vocab = [
      [w1, p1, m1, `Từ trọng tâm '${w1}' (${p1}) trong bài ${title}.`],
      [w2, p2, m2, `Từ trọng tâm '${w2}' (${p2}): đọc rõ trọng âm và âm cuối.`],
      [w3, p3, m3, `Từ trọng tâm '${w3}' (${p3}): dùng trong đời sống & công việc.`],
      [w4, p4, m4, `Từ trọng tâm '${w4}' (${p4}): vận dụng khi trao đổi và phản hồi.`]
    ].map(([word, ipa, meaning, tip]) => ({ word, ipa, pinyin: ipa, meaning, tip }));

    const wordsArr = s1En.replace(/[.?!]/g, "").split(/\s+/).filter(Boolean);
    const tiles = wordsArr.map((w, idx) => (idx === wordsArr.length - 1 ? `${w}.` : w));

    return {
      id,
      stage: info.stage,
      level: info.level,
      title: `Bài ${id}: ${title}`,
      subtitle: `Phát triển từ Bài ${id - 1} — Tình huống đời sống & công việc #${id}`,
      prereq: `Hoàn thành Bài ${id - 1}`,
      vocab,
      grammar: {
        formula: `Subject + verb (${w1} / ${w3}) + context`,
        explanation: `Vận dụng "${w1}" (${m1.toLowerCase()}) và "${w3}" (${m3.toLowerCase()}) trong chủ đề "${title}".`,
        tiles,
        answer: s1En,
        vi: s1Vi
      },
      dialogue: [
        { speaker: "Colleague A", target: s1En, ipa: p1, pinyin: p1, vi: s1Vi },
        { speaker: "Colleague B", target: s2En, ipa: p2, pinyin: p2, vi: s2Vi },
        { speaker: "Colleague A", target: `Let us keep ${w3} clear and review ${w4} together.`, ipa: p3, pinyin: p3, vi: `Hãy giữ ${m3.toLowerCase()} rõ ràng và cùng rà soát ${m4.toLowerCase()}.` }
      ],
      reading: { title: rTitle, text: rText, vi: rVi, question: rQ, options: rOpts, correctIndex: rAnsIdx },
      dictationTarget: dictWord,
      quiz: {
        question: `In "${title}", what does "${w1}" (${p1}) mean?`,
        options: [m1, "Buổi sáng", "Nhà ga"],
        correctIndex: 0
      }
    };
  }

  const list = [...CORE_EN.map(buildCore), ...EXTENDED_EN_6_TO_50.map(buildExt)].sort((a, b) => a.id - b.id);
  window.EN_LESSONS_50 = list;
  window.EN_LESSONS = list;
})();