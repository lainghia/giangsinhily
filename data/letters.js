const letter=`Gửi Nguyễn Thu Hoài, em bé của anh!
Vậy là chúng mình đã cùng nhau đón mùa Giáng sinh đầu tiên rồi đấy.
Anh vẫn thấy thật kỳ diệu khi giữa rất nhiều người ngoài kia, chúng mình lại có thể gặp nhau, thích nhau và trở thành một phần trong cuộc sống của nhau.
Ngày 05 tháng 09 năm 2026, thế giới vẫn quay như mọi ngày.
Nhưng thế giới của anh thì khác.
Vì từ hôm ấy, trong những dự định của anh bắt đầu có thêm một người mang tên Nguyễn Thu Hoài.
Anh không biết từ bao giờ mà một người lại có thể khiến anh vui chỉ bằng một tin nhắn, khiến anh nhớ nhung chỉ vì một ngày chưa được gặp.
Trước đây, Giáng sinh đối với anh cũng chỉ là một ngày lễ bình thường. Nhưng kể từ khi có em, anh lại có thêm một người để mong được gặp, một người để chuẩn bị những điều bất ngờ và một người để anh muốn dành những điều dịu dàng nhất.
Anh biết đôi khi anh còn vụng về, còn có những lúc chẳng biết phải thể hiện tình cảm của mình như thế nào.
Nhưng anh vẫn luôn muốn cố gắng, để em có thể cảm nhận được rằng mình đang được yêu thương thật nhiều.
Anh mong em luôn được là chính mình khi ở bên anh.
Có thể trẻ con một chút, nhõng nhẽo một chút, có thể kể cho anh nghe những câu chuyện chẳng đầu chẳng cuối, cũng có thể im lặng khi em chỉ muốn được ôm.
Anh mong những mùa Giáng sinh sau này, người cùng anh đi ngắm đèn, cùng anh chụp những bức ảnh ngốc nghếch, cùng anh ăn những món ngon và cùng anh than trời lạnh vẫn sẽ là em.
Cảm ơn em vì đã xuất hiện trong cuộc đời anh.
Cảm ơn em vì đã cho anh cơ hội được yêu thương em.
Và cảm ơn em vì đã là Nguyễn Thu Hoài của anh.
Merry Christmas, my little princess.
Anh yêu em.
Người yêu của em,
Lại Như Hiếu Nghĩa.`
const letters={
'buồn':'Em bé à, hôm nay có chuyện gì khiến em buồn thế?\nNếu hôm nay là một ngày chẳng dễ dàng, em cũng không cần phải cố tỏ ra mình ổn đâu. Cứ nghỉ ngơi một chút nhé.\nAnh mong mình có thể ở bên cạnh, ôm em thật lâu và lắng nghe tất cả những gì em muốn kể.',
'nhớ anh':'Nếu em đang đọc những dòng này vì nhớ anh, thì cho anh xin phép gửi trước một cái ôm thật chặt.\nCòn cái ôm thật thì anh xin nợ đến lần gặp tiếp theo nhé. Tính cả lãi nữa, mỗi ngày thêm một cái!',
'giận anh':'Đầu tiên cho anh xin phép được ngồi xuống cạnh em đã.\nAnh muốn nghe xem điều gì đã khiến em buồn và anh có thể làm gì để chúng mình hiểu nhau hơn. Nếu em cần thêm thời gian, anh đợi nhé.\nÀ, anh mang theo cả trà sữa rồi đây.',
'thấy cô đơn':'Bé Hoài ơi, đôi khi ở giữa rất nhiều người mà mình vẫn thấy lẻ loi nhỉ?\nNếu khó mở lời quá, em cứ nhắn anh một dấu chấm thôi. Khi thấy nó, anh sẽ biết mình cần hỏi em có muốn anh gọi không. Hai đứa mình cứ để máy đấy, nghe tiếng nhau cũng được.',
'mệt mỏi':'Em đặt điện thoại xuống một lát, thả lỏng vai, uống một ngụm nước nhé. Anh giữ chỗ ở đây cho em.\nViệc nào để được đến mai thì cứ để đến mai. Tối nay anh xin nhận phần nhắc em rằng hôm nay em đã cố gắng nhiều rồi. Ngủ ngon, em yêu.',
'cần một cái ôm':'Lại gần anh một chút nào. Anh mở sẵn hai tay rồi đây.\nCái ôm này không có đồng hồ tính giờ đâu. Khi nào em muốn buông thì mình buông, còn nếu em muốn thêm một cái nữa thì anh cũng đang định xin em đấy.',
'không tự tin':'Ước gì anh có thể cho em mượn đôi mắt của anh một lúc. Em sẽ thấy một cô gái vẫn đang từng chút một học cách làm những điều khó.\nCó thể hôm nay em chưa làm được như ý. Anh vẫn tự hào về từng lần em can đảm bắt đầu lại. Mình đi từng bước thôi nhé.',
'muốn được yêu thương':'Nguyễn Thu Hoài ơi, anh thương em. Anh muốn nói rõ ràng như thế để em khỏi phải đoán.\nEm không cần làm gì thật giỏi để đổi lấy sự dịu dàng cả. Kể cả hôm nay em chỉ cuộn tròn trong chăn, anh cũng muốn thơm lên trán cái cục chăn ấy một cái.'}
const miss='Cho anh xin một góc nhỏ trong chăn với.|Anh vừa gửi một nụ hôn, em nhận được chưa?|Có một chú gấu đang đếm ngược đến lần gặp em.|Mượn vai anh một chút nhé?|Cả dải ngân hà cũng không ôm vừa nỗi nhớ này.|Anh đang cười vì biết em bấm vào đây.|Bé Hoài ơi, quay sang đây anh bảo nhỏ. Yêu em!|Gửi em một cái nắm tay từ xa.|Nỗi nhớ của anh vừa tăng thêm một tầng mây.|Mai mình lại thích nhau tiếp nhé.|Anh đặt trước một cái ôm cho lần tới.|Hôm nay anh muốn nghe giọng em.|Chỗ ngồi cạnh anh vẫn để dành cho thỏ.|Em cười một cái cho trời bớt lạnh đi.|Nhớ ăn ngon nhé, người anh thương.|Anh xin tự nguyện làm gối ôm.|Cho gấu theo em về nhà được không?|Một nửa chiếc bánh của anh là của em.|Đang thiếu một bé thỏ trong vòng tay.|Anh mong hôm nay có ai đó dịu dàng với em.|Nếu chưa có ai khen em xinh thì để anh.|Anh muốn được nghe chuyện hôm nay của em.|Chạm má vào đây, anh thơm cái nào.|Cất anh vào túi áo mang đi cùng nhé.|Anh thích em thêm một tí nữa rồi.|Nỗi nhớ này vị trà sữa, thêm trân châu.|Anh để một ngôi sao sáng chờ em.|Mỗi lần em ghé là một lần anh vui.|Em có muốn cùng anh ngắm trăng không?|Lại đây, anh ủ ấm hai bàn tay cho.'.split('|')
const terms=['Bên A có trách nhiệm yêu thương, quan tâm và trân trọng Bên B.','Hai bên có quyền được ôm khi cảm thấy mệt mỏi.','Khi có chuyện buồn, hai bên được phép chia sẻ và lắng nghe nhau.','Khi giận nhau, hai bên sẽ cùng cố gắng tìm cách giải quyết.','Hai bên tôn trọng những sở thích, ước mơ và khoảng trời riêng của nhau.','Bên A tự nguyện đảm nhận chức vụ người yêu, nhiếp ảnh gia và người mua trà sữa cho Bên B.','Hai bên cùng cố gắng để tạo nên thật nhiều kỷ niệm đẹp.']
const promiseText='Anh không hứa sẽ trở thành một người hoàn hảo, nhưng anh sẽ luôn cố gắng để trở thành một người khiến em cảm thấy được yêu thương.'
