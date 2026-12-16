const config={
 sender:'Lại Như Hiếu Nghĩa', recipient:'Nguyễn Thu Hoài',start:'2026-09-05',
 nicknames:['Em bé','Bé Hoài','Công chúa nhỏ','Em yêu','Người anh thương'],
 greeting:'Giữa hàng tỷ vì sao trong vũ trụ, anh lại may mắn tìm thấy một người khiến thế giới của anh trở nên đặc biệt.',
 music:'',voice:'',video:'',
 memories:[{"src": "images/couple/memory-1.webp", "title": "Cùng em đi khắp thế gian", "note": "Thế giới rộng lớn thật đấy, nhưng anh vẫn thích đứng cạnh em nhất.", "real": true}, {"src": "images/couple/memory-2.webp", "title": "Công chúa nhỏ", "note": "Công chúa nhỏ trong mắt anh.", "real": true}, {"src": "images/couple/memory-3.webp", "title": "Bông hoa của anh", "note": "Giữa muôn vàn bông hoa, anh vẫn chọn ngắm em.", "real": true}, {"src": "images/couple/memory-4.webp", "title": "Một góc bình yên", "note": "Hạnh phúc đôi khi chỉ đơn giản là được ngồi cạnh nhau.", "real": true}, {"src": "images/couple/memory-5.webp", "title": "Hai đứa ngốc", "note": "Hai đứa ngốc, một tình yêu.", "real": true}, {"src": "images/couple/memory-6.webp", "title": "Đi ăn cùng em", "note": "Muốn dẫn em đi ăn thật nhiều món ngon, rồi ngắm em cười.", "real": true}],
 photos:[
 {src:'images/couple/0.webp',title:'Một miếng cho em',date:'',note:'Miếng có dâu tây to nhất ấy. Anh để dành cho em.'},
 {src:'images/couple/1.webp',title:'Hẹn nhau trên cao',note:'Nếu em sợ độ cao thì cứ nắm tay anh. Nếu không sợ… cũng nắm được mà!'},
 {src:'images/couple/2.webp',title:'Hai đứa và trời sao',note:'Anh có một hành tinh, vừa đủ chỗ cho hai đứa mình.'},
 {src:'images/couple/3.webp',title:'Mùa đông trong mơ',note:'Ước gì lúc em đọc đến đây, anh có thể kéo chăn lên tận cằm cho em.'}],
 vouchers:['Một cốc trà sữa do anh mua','Một buổi hẹn hò do anh chi trả','Một cái ôm thật lâu','Một bó hoa bất ngờ','Một bữa ăn theo yêu cầu','Một buổi xem phim cùng anh','Một điều ước trong khả năng của anh','Một ngày được anh chiều hết mức','Một lần anh làm nhiếp ảnh gia riêng cho em','Một buổi đi chơi do em lựa chọn']
}

config.photos = [...config.memories, ...config.photos];
