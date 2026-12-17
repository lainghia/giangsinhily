const letter="Gửi Nguyễn Thu Hoài, công chúa nhỏ của anh!\nAnh không giỏi viết mấy lời tình cảm đâu, nhưng hôm nay anh muốn nói với em một chút.\nTừ ngày yêu em, anh bắt đầu nghĩ nhiều hơn về chuyện của hai đứa sau này.\nAnh muốn đi khám phá những thứ mới mẻ với em, đi ăn những món ngon, đến những nơi mình chưa đến…\nAnh biết yêu nhau đâu phải ngày nào cũng vui.\nSẽ có những lúc hai đứa mệt, giận nhau, hay anh vô tình làm em buồn.\nNhững lúc như thế, anh mong em cứ nói với anh, đừng phải tự giữ hết trong lòng.\nAnh muốn hiểu em hơn và biết cách yêu em tốt hơn, chứ không chỉ nói là anh yêu em.\nAnh rất vui vì mình đã yêu nhau, mới hơn ba tháng thôi mà anh đã thấy có rất nhiều điều đáng nhớ.\nAnh mong sau này khi nghĩ lại, em cũng thấy vui vì hồi ấy đã chọn anh.\nCái vườn hoa này anh làm vì muốn được tặng em hoa, em có thấy đẹp hong? Dù chỉ là ở trên màn hình thôi nhưng mà anh mong em sẽ thấy vui ạ.\nCái bánh thì anh muốn em được tự làm, để món quà này cũng có một phần của em.\nCòn căn nhà, anh làm vì anh thích nghĩ đến một ngày hai đứa được ở bên nhau ạ.\nAnh cũng chẳng biết món quà này có hợp ý em hết không nữa.\nAnh chỉ mong trong lúc em chơi, sẽ có vài chỗ khiến em bất ngờ rồi cười.\nAnh đã chỉnh đi chỉnh lại khá nhiều thứ chỉ vì muốn nó đẹp hơn một chút cho em.\nThế nên nếu có chỗ nào còn vụng về em bỏ qua cho anh nhen\nGiáng sinh này là lần đầu của hai đứa, anh mong sau này mình còn đón thêm nhiều mùa Giáng sinh cùng nhau.\nCảm ơn em vì đã đến bên anh.\nCảm ơn em vì đã yêu anh, kể cả ở những lúc anh còn chưa biết cách yêu cho thật tốt.\nChúc em bé của anh một Giáng sinh thật vui và ấm áp. Anh yêu em nhiều.\n\nAnh yêu em ♥️\nNgười yêu em,\nLại Như Hiếu Nghĩa.";
const letters={
  "buồn": "Em bé à, hôm nay có chuyện gì khiến em buồn thế?\nNếu hôm nay là một ngày hong zuii em cũng không cần phải cố tỏ ra mình ổn đâu. Cứ nghỉ ngơi một chút nhé.\nAnh vẫn luôn ở đây để lắng nghe và chia sẻ cùng em nè, iu nhắm",
  "nhớ anh": "Nếu em đang đọc những dòng này vì nhớ anh thì cho anh xin phép gửi trước một cái ôm thật lâu nhaa.\nCòn cái ôm thật thì anh xin nợ đến lần gặp tiếp theo nhé. Tính cả lãi nữa, mỗi ngày thêm một cái hihihi",
  "giận anh": "Đầu tiên cho anh xin phép được ngồi xuống cạnh em đã.\nAnh muốn nghe xem điều gì đã khiến em buồn và anh có thể làm gì để chúng mình hiểu nhau hơn. Nếu em cần thêm thời gian suy nghĩ thì gặp anh mà nghĩ chứ buồn mà ở một mình lại càng buồn hoiii.\nGặp anh đi, anhh mang theo cả trà sữa rồi đây nà",
  "thấy cô đơn": "Cún iu ơi, đôi khi ở giữa rất nhiều người mà mình vẫn thấy lẻ loi phải hong?\nAnh nghĩ trong những lúc như zạy em hãy nhắn ngay cho anh một tiếng nghe chuaa\nHai đứa mình cứ để máy đấy, nghe tiếng nhau cũng được ạ.",
  "mệt mỏi": "Em đặt điện thoại xuống một lát, thả lỏng vai, uống một ngụm nước nhen. Anh đấm lưng cho naaa.\nViệc nào để được đến mai thì cứ để đến mai nghe rõ chuaaa.\nTối nay anh xin nhận phần nhắc em rằng hôm nay em đã cố gắng nhiều rồi. Ngủ ngon nha em yêu.",
  "cần một cái ôm": "Lại gần anh một chút nào. Anh mở sẵn hai tay rồi đây.\nCái ôm này không có đồng hồ tính giờ đâu. Khi nào em muốn buông thì mình buông, còn nếu em muốn thêm một cái nữa thì anh cũng đang định xin em đấy hehe",
  "không tự tin": "Ước gì anh có thể cho em mượn đôi mắt của anh một lúc thì em sẽ thấy một cô gái siu cutii đang nỗ lực chiến đấu hết mình đóa.\nCó thể hôm nay em chưa làm được như ý nhưng anh rấc tự hào về emmm, bình tĩnh tự tin chiến thắng nhen.",
  "muốn được yêu thương": "Nguyễn Thu Hoài anh yêu em. Anh muốn nói rõ ràng như thế để em khỏi phải đoán.\nEm không cần làm gì thật giỏi để đổi lấy sự dịu dàng cả. Kể cả hôm nay em chỉ cuộn tròn trong chăn, anh cũng muốn thơm lên trán cái cục chăn ấy một cái, cute dã man lun ấy"
};
const miss=[
  "Anh muốn nằm cạnh em một lúc quá.",
  "Tự nhiên muốn thơm em một cái.",
  "Bao giờ mình lại được gặp nhau nhỉ?",
  "Mệt thì tựa vào anh một tí nha em.",
  "Nhớ em thật đấy, giờ mà được gặp thì tốt biết mấy.",
  "Em đang đọc cái này có cười không? Anh tò mò quá.",
  "Hoài ơi, anh yêu em!",
  "Giờ mà được nắm tay em đi dạo thì thích nhỉ.",
  "Anh đang làm việc mà lại nghĩ đến em rồi.",
  "Mình đi Tây Hồ đi.",
  "Hôm sau gặp, cho anh ôm em lâu một chút.",
  "Anh muốn gọi điện nghe giọng em.",
  "Ăn đấm hong",
  "Em cười cute nhắm, xinh ơi là xinh.",
  "Em nhớ ăn uống đầy đủ nhé, đừng làm anh lo.",
  "Anh xin tự nguyện làm gối ôm.",
  "Anh muốn ôm em quaaaa",
  "Lúc em đi chơi nhớ gửi ảnh cho anh coi với nhaa",
  "Anh nhớ Thu Hoài nhiềuuuu",
  "Hôm nay có gì vui hong kể anh nghe voiii.",
  "Em xinh gái quá rồi đấy nhé.",
  "Anh muốn được nghe chuyện hôm nay của em.",
  "Cho anh thơm cái nhaaa",
  "Đưa tay đây để anh nắm cả lạnh rồi.",
  "Anh thích em thêm nhiều tí nữa rồi.",
  "Mua kẹo cho anh đi",
  "Muốn cắn cho phát",
  "Anh qua đón em nha :v",
  "Em ơi sao em chạy nhong nhong z",
  "Tuatttttttt"
];
const terms=[
  "Bên A có trách nhiệm yêu thương, quan tâm và trân trọng Bên B.",
  "Hai bên có quyền được ôm khi cảm thấy mệt mỏi.",
  "Khi có chuyện buồn, hai bên được phép chia sẻ và lắng nghe nhau.",
  "Khi giận nhau, hai bên sẽ cùng cố gắng tìm cách giải quyết.",
  "Hai bên tôn trọng những sở thích, ước mơ và khoảng trời riêng của nhau.",
  "Bên A tự nguyện đảm nhận chức vụ người yêu của Bên B.",
  "Hai bên cùng cố gắng để tạo nên thật nhiều kỷ niệm đẹp."
];
const promiseText="Anh không hứa sẽ trở thành một người hoàn hảo, nhưng anh sẽ luôn cố gắng để trở thành một người khiến em cảm thấy được yêu thương.";
