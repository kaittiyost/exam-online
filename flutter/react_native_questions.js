const Questions = [
  {
    "type": "m",
    "question": "ภาษาโปรแกรมหลักที่ใช้ในการพัฒนาแอปพลิเคชัน Flutter คือภาษาใด",
    "code": "",
    "answer": "Dart",
    "choices": [
      "JavaScript",
      "Dart",
      "Kotlin",
      "Swift"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "ไฟล์ใดทำหน้าที่จัดการไลบรารีภายนอก (Dependencies) และการตั้งค่าของโปรเจกต์ Flutter",
    "code": "",
    "answer": "pubspec.yaml",
    "choices": [
      "package.json",
      "build.gradle",
      "pubspec.yaml",
      "AndroidManifest.xml"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใน Flutter CLI ที่ใช้สำหรับตรวจสอบความพร้อมและซอฟต์แวร์ที่ติดตั้งในเครื่องพัฒนา",
    "code": "",
    "answer": "flutter doctor",
    "choices": [
      "flutter check",
      "flutter doctor",
      "flutter status",
      "flutter verify"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "คลังแพ็กเกจและปลั๊กอินอย่างเป็นทางการสำหรับการค้นหาแพ็กเกจของ Flutter คือแพลตฟอร์มใด",
    "code": "",
    "answer": "pub.dev",
    "choices": [
      "npm.js",
      "pub.dev",
      "github.com",
      "crates.io"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "ฟีเจอร์ใดของ Flutter ที่ช่วยให้ผู้พัฒนารีโหลดการเปลี่ยนแปลงของโค้ดบน UI ได้อย่างรวดเร็วโดยไม่ต้องเริ่มต้นแอปใหม่ทั้งหมด",
    "code": "",
    "answer": "Hot Reload",
    "choices": [
      "Hot Reload",
      "Quick Refresh",
      "Fast Rebuild",
      "Live Reload"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "เมื่อต้องการอัปเดต Flutter SDK ให้เป็นเวอร์ชันล่าสุด ควรใช้คำสั่งใดใน Terminal",
    "code": "",
    "answer": "flutter upgrade",
    "choices": [
      "flutter update",
      "flutter upgrade",
      "flutter fetch",
      "flutter install --latest"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "เครื่องมือทดลองเขียนและรันโค้ด Dart ผ่านเว็บเบราว์เซอร์โดยไม่ต้องติดตั้ง SDK บนเครื่องคืออะไร",
    "code": "",
    "answer": "DartPad",
    "choices": [
      "DartConsole",
      "DartPad",
      "FlutterPlayground",
      "DartWeb"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "เอกสารสิทธิ์การใช้งานเว็บไซต์คู่มือ Flutter (docs.flutter.dev) อยู่ภายใต้สัญญาอนุญาตแบบใด",
    "code": "",
    "answer": "Creative Commons Attribution 4.0 International",
    "choices": [
      "MIT License",
      "Creative Commons Attribution 4.0 International",
      "GPL v3",
      "Apache 2.0"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใช้สร้างโครงสร้างโปรเจกต์ Flutter ใหม่ชื่อ my_app ผ่าน Command Line",
    "code": "",
    "answer": "flutter create my_app",
    "choices": [
      "flutter init my_app",
      "flutter new my_app",
      "flutter create my_app",
      "flutter start my_app"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "ปรัชญาการออกแบบโครงสร้าง UI ใน Flutter กำหนดไว้ว่าอย่างไร",
    "code": "",
    "answer": "Everything is a widget",
    "choices": [
      "Everything is an object",
      "Everything is a widget",
      "Everything is a component",
      "Everything is a view"
    ],
    "category": "พื้นฐานและการติดตั้ง Flutter"
  },
  {
    "type": "m",
    "question": "ข้อใดเป็นลักษณะเฉพาะของ StatelessWidget",
    "code": "",
    "answer": "ไม่มีการเปลี่ยนสถานะภายในขณะแอปพลิเคชันกำลังทำงาน",
    "choices": [
      "สามารถเปลี่ยนค่าตัวแปรภายในแล้วอัปเดตหน้าจออัตโนมัติ",
      "ไม่มีการเปลี่ยนสถานะภายในขณะแอปพลิเคชันกำลังทำงาน",
      "จำเป็นต้องเรียก setState() เพื่อวาด UI ใหม่",
      "ใช้สำหรับรับข้อมูลฟอร์มที่เปลี่ยนค่าอยู่ตลอดเวลา"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "ชุดองค์ประกอบ UI สไตล์ Material Design เหมาะสำหรับแอปพลิเคชันบนแพลตฟอร์มใดเป็นหลัก",
    "code": "",
    "answer": "Android",
    "choices": [
      "iOS",
      "Android",
      "macOS",
      "Windows"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "ชุด Widget ที่ออกแบบตามคู่มือ Visual Design ของระบบปฏิบัติการ iOS เรียกว่าอะไร",
    "code": "",
    "answer": "Cupertino",
    "choices": [
      "Material",
      "Cupertino",
      "Fluent",
      "Aqua"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "Widget ตัวใดทำหน้าที่แสดงผลข้อความบนหน้าจอแอปพลิเคชัน",
    "code": "",
    "answer": "Text",
    "choices": [
      "Label",
      "TextView",
      "Text",
      "StringBox"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "หากต้องการนำรูปภาพจาก URL อินเทอร์เน็ตมาแสดงในแอป ต้องใช้คอนสตรัคเตอร์ใดของ Image",
    "code": "",
    "answer": "Image.network",
    "choices": [
      "Image.asset",
      "Image.file",
      "Image.network",
      "Image.memory"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "Widget ใดใช้สำหรับแสดงภาพแบบค่อยๆ จางปรากฏขึ้น (Fade-in) พร้อมแสดงภาพตัวอย่างระหว่างรอโหลด",
    "code": "",
    "answer": "FadeInImage",
    "choices": [
      "NetworkImage",
      "ProgressiveImage",
      "FadeInImage",
      "PlaceholderImage"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "หากต้องการสร้างปุ่มกดรูปภาพพร้อมเอฟเฟกต์การกดแบบ Ripple Effect ควรเลือกใช้ Widget ใด",
    "code": "",
    "answer": "InkWell",
    "choices": [
      "GestureDetector",
      "InkWell",
      "Container",
      "SizedBox"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "Widget ใดจัดอยู่ในกลุ่มปุ่มกดพื้นฐานตามมาตรฐาน Material Design",
    "code": "",
    "answer": "ElevatedButton",
    "choices": [
      "ElevatedButton",
      "ClickableBox",
      "TouchArea",
      "InputButton"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "เพื่อป้องกันไม่ให้ UI แสดงผลทับซ้อนกับบริเวณ Notch หรือพื้นที่กล้องบนหน้าจอมือถือ ต้องห่อหุ้มด้วย Widget ใด",
    "code": "",
    "answer": "SafeArea",
    "choices": [
      "Padding",
      "SafeArea",
      "Container",
      "Margin"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "ข้อใดระบุความแตกต่างระหว่าง StatelessWidget และ StatefulWidget ได้ถูกต้องที่สุด",
    "code": "",
    "answer": "StatefulWidget สามารถเรียก setState() เพื่อวาด UI ใหม่เมื่อข้อมูลเปลี่ยนแปลงได้",
    "choices": [
      "StatelessWidget ไม่สามารถรับพารามิเตอร์ใดๆ ได้",
      "StatefulWidget สามารถเรียก setState() เพื่อวาด UI ใหม่เมื่อข้อมูลเปลี่ยนแปลงได้",
      "StatelessWidget ใช้ทรัพยากรหน่วยความจำมากกว่า StatefulWidget",
      "StatefulWidget ไม่สามารถใช้ร่วมกับ Row หรือ Column ได้"
    ],
    "category": "โครงสร้างและประเภทของ Widget"
  },
  {
    "type": "m",
    "question": "กฎพื้นฐานในการจัดเลย์เอาต์ของ Flutter กล่าวไว้อย่างไร",
    "code": "",
    "answer": "Constraints flow down. Sizes flow up. Parents set positions",
    "choices": [
      "Sizes flow down. Constraints flow up. Children set positions",
      "Constraints flow down. Sizes flow up. Parents set positions",
      "Parents set sizes. Children set constraints. Positions flow up",
      "Constraints and sizes flow together in both directions"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "หากต้องการจัดเรียง Widget ลูกให้อยู่ในแนวตั้งเรียงต่อกันจากบนลงล่าง ควรใช้ Widget ใด",
    "code": "",
    "answer": "Column",
    "choices": [
      "Row",
      "Column",
      "Stack",
      "ListView"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "หากต้องการจัดเรียง Widget ลูกให้อยู่ในแนวนอนเรียงต่อกันจากซ้ายไปขวา ควรใช้ Widget ใด",
    "code": "",
    "answer": "Row",
    "choices": [
      "Row",
      "Column",
      "Stack",
      "GridView"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "หากต้องการจัดเรียง Widget แบบซ้อนทับกันเป็นชั้นๆ (Layer) ควรเลือกใช้ Widget ใด",
    "code": "",
    "answer": "Stack",
    "choices": [
      "Row",
      "Column",
      "Stack",
      "Wrap"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "Widget ใดทำหน้าที่ขยายขนาดชิ้นส่วนลูกให้เต็มพื้นที่ที่เหลืออยู่ใน Row หรือ Column",
    "code": "",
    "answer": "Expanded",
    "choices": [
      "Padding",
      "Expanded",
      "SizedBox",
      "Container"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "หากต้องการสร้างพื้นที่ว่างขนาดกำหนดแน่นอนระหว่าง Widget สองชิ้น ควรใช้ Widget ใดที่เบาที่สุด",
    "code": "",
    "answer": "SizedBox",
    "choices": [
      "SizedBox",
      "Container",
      "Padding",
      "Align"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "Widget ใดใช้สำหรับแสดงผลรายการข้อมูลจำนวนมากที่สามารถเลื่อน (Scroll) ดูได้",
    "code": "",
    "answer": "ListView",
    "choices": [
      "Column",
      "Row",
      "ListView",
      "Stack"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "คอนสตรัคเตอร์ใดของ ListView ที่เหมาะสำหรับรายการข้อมูลที่มีจำนวนมากหรือมีความยาวไม่จำกัดเพื่อประหยัดหน่วยความจำ",
    "code": "",
    "answer": "ListView.builder",
    "choices": [
      "ListView.all",
      "ListView.builder",
      "ListView.fixed",
      "ListView.static"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "หากต้องการจัดวางข้อมูลเป็นตารางกริดแบบหลายคอลัมน์ ควรเลือกใช้ Widget ใด",
    "code": "",
    "answer": "GridView",
    "choices": [
      "TableGrid",
      "GridView",
      "RowLayout",
      "FlexGrid"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "การใช้งาน Slivers ใน Flutter มีวัตถุประสงค์หลักเพื่ออะไร",
    "code": "",
    "answer": "สร้างเอฟเฟกต์การเลื่อนหน้าจอที่ซับซ้อนและปรับแต่งการ Scroll แบบพิเศษ",
    "choices": [
      "จัดการแปลงรูปแบบภาพ",
      "สร้างเอฟเฟกต์การเลื่อนหน้าจอที่ซับซ้อนและปรับแต่งการ Scroll แบบพิเศษ",
      "เชื่อมต่อฐานข้อมูล SQLite",
      "กำหนดสิทธิ์การใช้งานไมโครโฟน"
    ],
    "category": "การจัดเลย์เอาต์และการออกแบบ UI"
  },
  {
    "type": "m",
    "question": "Widget ใดใน Flutter ที่ใช้สำหรับรับข้อมูลข้อความที่ผู้ใช้พิมพ์ผ่านคีย์บอร์ด",
    "code": "",
    "answer": "TextField",
    "choices": [
      "TextInput",
      "TextField",
      "FormText",
      "EditBox"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "คลาสใดทำหน้าที่ควบคุม อ่านค่า หรือเปลี่ยนแปลงข้อความภายใน TextField",
    "code": "",
    "answer": "TextEditingController",
    "choices": [
      "InputController",
      "TextEditingController",
      "FormController",
      "FieldManager"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "หากต้องการสร้างฟอร์มพร้อมระบบตรวจสอบความถูกต้องของข้อมูล (Validation) ควรใช้ Widget ใดเป็นตัวห่อหุ้ม",
    "code": "",
    "answer": "Form",
    "choices": [
      "Form",
      "FieldGroup",
      "InputContainer",
      "ValidationBox"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "คีย์ชนิดใดที่ใช้สำหรับอ้างอิงสถานะของ FormWidget เพื่อเรียกคำสั่ง validate()",
    "code": "",
    "answer": "GlobalKey<FormState>",
    "choices": [
      "LocalKey",
      "GlobalKey<FormState>",
      "UniqueKey",
      "ValueKey"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "Widget ช่องป้อนข้อความชนิดใดที่มีพารามิเตอร์ validator สำหรับเขียนเงื่อนไขตรวจสอบข้อมูลในตัว",
    "code": "",
    "answer": "TextFormField",
    "choices": [
      "TextField",
      "TextFormField",
      "ValidateField",
      "CustomInput"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "หากต้องการจัดการโฟกัสการพิมพ์ของคีย์บอร์ดให้ย้ายไปยังช่องป้อนข้อมูลถัดไป ต้องใช้คลาสใด",
    "code": "",
    "answer": "FocusNode",
    "choices": [
      "FocusNode",
      "KeyManager",
      "InputFocus",
      "CursorController"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "Widget ใดใช้สำหรับดักจับท่าทางการสัมผัสหน้าจอ เช่น การแตะ (Tap) หรือการลาก (Drag)",
    "code": "",
    "answer": "GestureDetector",
    "choices": [
      "TouchListener",
      "GestureDetector",
      "ClickListener",
      "InputDetector"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "หากต้องการรองรับฟีเจอร์ ปัดเพื่อลบ (Swipe to dismiss) รายการออกจากลิสต์ ควรใช้ Widget ใด",
    "code": "",
    "answer": "Dismissible",
    "choices": [
      "Swipeable",
      "Dismissible",
      "RemoveTile",
      "Deletable"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใช้สำหรับสั่งปิดการแสดงผลซอฟต์คีย์บอร์ดบนหน้าจอเมื่อกดปุ่มบันทึกข้อมูล",
    "code": "",
    "answer": "FocusScope.of(context).unfocus()",
    "choices": [
      "Keyboard.close()",
      "FocusScope.of(context).unfocus()",
      "InputMethod.hide()",
      "TextField.clearFocus()"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "ข้อใดเป็นวิธียอดนิยมในการรับแจ้งเตือนเมื่อข้อความใน TextField เกิดการเปลี่ยนแปลง",
    "code": "",
    "answer": "ส่ง callback ให้พารามิเตอร์ onChanged",
    "choices": [
      "ส่ง callback ให้พารามิเตอร์ onChanged",
      "เรียกคำสั่ง rebuild()",
      "ใช้การคลิกปุ่ม Submit เท่านั้น",
      "ตั้งค่าใน pubspec.yaml"
    ],
    "category": "การรับข้อมูลและการจัดการฟอร์ม"
  },
  {
    "type": "m",
    "question": "คลาสหลักใน Flutter ที่ทำหน้าที่จัดการการเปลี่ยนหน้าจอแบบ Stack (Push / Pop) คือคลาสใด",
    "code": "",
    "answer": "Navigator",
    "choices": [
      "Router",
      "Navigator",
      "ScreenManager",
      "PageController"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใช้สำหรับเปิดหน้าจอใหม่ทับลงบน Stack การนำทาง",
    "code": "",
    "answer": "Navigator.push()",
    "choices": [
      "Navigator.open()",
      "Navigator.push()",
      "Navigator.forward()",
      "Navigator.add()"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใช้สำหรับปิดหน้าจอปัจจุบันเพื่อย้อนกลับไปยังหน้าจอก่อนหน้า",
    "code": "",
    "answer": "Navigator.pop()",
    "choices": [
      "Navigator.back()",
      "Navigator.close()",
      "Navigator.pop()",
      "Navigator.remove()"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "หากต้องการส่งข้อมูลกลับไปยังหน้าจอก่อนหน้าเมื่อปิดหน้าจอปัจจุบัน สามารถส่งข้อมูลผ่านฟังก์ชันใด",
    "code": "",
    "answer": "Navigator.pop(context, resultData)",
    "choices": [
      "Navigator.pop(context, resultData)",
      "Navigator.send(resultData)",
      "Navigator.returnBack(resultData)",
      "Navigator.exit(resultData)"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "ในการส่งข้อมูลไปยังหน้าจอถัดไป สามารถทำผ่านช่องทางใดได้เบื้องต้น",
    "code": "",
    "answer": "ส่งผ่าน Constructor ของ Widget หน้าปลายทาง",
    "choices": [
      "ส่งผ่าน Constructor ของ Widget หน้าปลายทาง",
      "เขียนลงไฟล์pubspec.yaml",
      "ใช้คำสั่ง print()",
      "ต้องสร้างฐานข้อมูลใหม่เสมอ"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "Widget ใดช่วยในการสร้างเมนูด้านข้าง (Side Navigation) ที่สไลด์ออกมาจากขอบหน้าจอ",
    "code": "",
    "answer": "Drawer",
    "choices": [
      "SideMenu",
      "Drawer",
      "NavigationSheet",
      "SlidePanel"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "การจัดการสลับหน้าจอด้วยแถบแท็บด้านล่างหรือด้านบน แอปพลิเคชันนิยมใช้ Widget ใดร่วมกับ TabBarView",
    "code": "",
    "answer": "TabController",
    "choices": [
      "TabController",
      "PageManager",
      "NavigationHost",
      "SheetController"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "ฟีเจอร์ใดของ Flutter Navigation ที่รองรับเปิดแอปผ่าน URL ลิงก์ภายนอก เช่น HTTP Link",
    "code": "",
    "answer": "Deep linking",
    "choices": [
      "Deep linking",
      "External routing",
      "Web redirect",
      "Link binding"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "หากต้องการแสดงผล Modal Bottom Sheet สไตล์ iOS เรียกว่าอะไร",
    "code": "",
    "answer": "Cupertino sheet",
    "choices": [
      "Material sheet",
      "Cupertino sheet",
      "iOS Dialog",
      "ActionSheet"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "การกำหนดตั้งค่ารูปแบบโครงสร้าง URL บนเว็บเบราว์เซอร์ของ Flutter Web จัดอยู่ในหัวข้อใด",
    "code": "",
    "answer": "URL strategies",
    "choices": [
      "URL strategies",
      "Web routing rules",
      "Path mappings",
      "HTTP headers"
    ],
    "category": "การจัดการเส้นทางและการนำทาง"
  },
  {
    "type": "m",
    "question": "การคิดสร้าง UI ใน Flutter แบบ Declarative UI มีหลักการอย่างไร",
    "code": "",
    "answer": "UI เป็นผลลัพธ์จากฟังก์ชันของ State หรือ UI = f(state)",
    "choices": [
      "UI เป็นผลลัพธ์จากฟังก์ชันของ State หรือ UI = f(state)",
      "State เป็นผลลัพธ์จากการวาดหน้าจอ UI",
      "UI และ State ไม่มีความเกี่ยวข้องกัน",
      "การแก้ไข UI ทำได้โดยตรงโดยไม่ต้องเปลี่ยน State"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "สถานะประเภท Ephemeral State หมายถึงอะไร",
    "code": "",
    "answer": "สถานะชั่วคราวระดับตัว Widget เดียว เช่น หน้าปัจจุบันของ PageView หรือสถานะปุ่มกด",
    "choices": [
      "สถานะระดับทั้งแอปพลิเคชัน เช่น ข้อมูลโปรไฟล์ผู้ใช้",
      "สถานะชั่วคราวระดับตัว Widget เดียว เช่น หน้าปัจจุบันของ PageView หรือสถานะปุ่มกด",
      "ข้อมูลที่บันทึกลงดิสก์ถาวร",
      "ข้อมูลการรับส่งกับเซิร์ฟเวอร์"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "สถานะประเภท App State หมายถึงอะไร",
    "code": "",
    "answer": "สถานะที่แชร์ร่วมกันหลายหน้าในแอป เช่น ตระกร้าสินค้า หรือสถานะล็อกอินของผู้ใช้",
    "choices": [
      "สถานะการสั่นของคีย์บอร์ด",
      "สถานะที่แชร์ร่วมกันหลายหน้าในแอป เช่น ตระกร้าสินค้า หรือสถานะล็อกอินของผู้ใช้",
      "สีของปุ่มใน Widget เดียว",
      "ตำแหน่งเคอร์เซอร์ใน TextField"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใช้ในการแจ้ง Flutter ให้ทำการสั่ง Rebuild UI ของ StatefulWidget เมื่อข้อมูลเปลี่ยน",
    "code": "",
    "answer": "setState()",
    "choices": [
      "updateUI()",
      "setState()",
      "refresh()",
      "rebuild()"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "คลาสพื้นฐานใน Flutter ที่สืบทอดมาจาก Listenable ใช้ส่งสัญญาณแจ้งเตือนเมื่อข้อมูลเปลี่ยนค่าคืออะไร",
    "code": "",
    "answer": "ChangeNotifier",
    "choices": [
      "ChangeNotifier",
      "StateNotifier",
      "DataStream",
      "EventController"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "Widget ใดทำหน้าที่รับฟังการเปลี่ยนแปลงของ ChangeNotifier แล้วสั่ง Rebuild UI เฉพาะส่วน",
    "code": "",
    "answer": "ListenableBuilder หรือ AnimatedBuilder",
    "choices": [
      "ListenableBuilder หรือ AnimatedBuilder",
      "Container",
      "StatefulBuilder",
      "StreamView"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "ข้อใด ไม่ใช่ เครื่องมือการจัดการสถานะ (State Management Option) ที่แพร่หลายใน Flutter",
    "code": "",
    "answer": "jQuery",
    "choices": [
      "Provider",
      "Riverpod",
      "Bloc",
      "jQuery"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "แนวคิดเรื่อง Lift state up หมายถึงอะไรในการจัดการสถานะ",
    "code": "",
    "answer": "ย้ายสถานะขึ้นไปไว้ที่ Parent Widget ร่วมเพื่อใช้ข้อมูลร่วมกันใน Child Widget หลายตัว",
    "choices": [
      "ย้ายสถานะไปเก็บไว้บนคลาวด์",
      "ย้ายสถานะขึ้นไปไว้ที่ Parent Widget ร่วมเพื่อใช้ข้อมูลร่วมกันใน Child Widget หลายตัว",
      "ลบสถานะทิ้งจากหน่วยความจำ",
      "แปลงสถานะเป็นภาพกราฟิก"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "Widget พื้นฐานของ Flutter ที่ช่วยส่งข้อมูลลงไปยัง Widget ลูกหลานใน Tree โดยไม่ต้องผ่าน Constructor คือ Widget ใด",
    "code": "",
    "answer": "InheritedWidget",
    "choices": [
      "InheritedWidget",
      "PassDownWidget",
      "RootWidget",
      "ParentWidget"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "เหตุใดจึงไม่ควรใช้ setState() ในการจัดการสถานะระดับทั้งแอปพลิเคชัน (App State)",
    "code": "",
    "answer": "เพราะส่งผลให้เกิดการ Rebuild ทั้งวงกว้าง ทำให้ประสิทธิภาพแอปพลิเคชันลดลง",
    "choices": [
      "เพราะทำให้เกิดเออร์เรอร์คอมไพล์ไม่ผ่าน",
      "เพราะส่งผลให้เกิดการ Rebuild ทั้งวงกว้าง ทำให้ประสิทธิภาพแอปพลิเคชันลดลง",
      "เพราะ setState() ใช้ได้กับ StatelessWidget เท่านั้น",
      "เพราะระบบปฏิบัติการจะบล็อกแอปพลิเคชัน"
    ],
    "category": "การจัดการสถานะ (State Management)"
  },
  {
    "type": "m",
    "question": "แพ็กเกจยอดนิยมใน Flutter สำหรับส่งคำขอ HTTP Request ไปยัง Web API คือแพ็กเกจใด",
    "code": "",
    "answer": "http",
    "choices": [
      "http",
      "dio_net",
      "web_fetch",
      "api_connect"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "การจัดการการทำงานแบบประสานเวลา (Asynchronous) ในภาษา Dart นิยมใช้ประเภทข้อมูลใด",
    "code": "",
    "answer": "Future",
    "choices": [
      "Promise",
      "Future",
      "Task",
      "AsyncResult"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใน Dart ที่ใช้ร่วมกับ async เพื่อรอผลลัพธ์จาก Future",
    "code": "",
    "answer": "await",
    "choices": [
      "wait",
      "await",
      "then",
      "yield"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "การแปลงข้อความ JSON String ให้เป็น Map หรือ Object ในภาษา Dart ต้องใช้ฟังก์ชันใด",
    "code": "",
    "answer": "jsonDecode()",
    "choices": [
      "jsonParse()",
      "jsonDecode()",
      "JSON.stringify()",
      "convertJson()"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "การแปลง Object หรือ Map ใน Dart เป็นข้อความ JSON String ต้องใช้ฟังก์ชันใด",
    "code": "",
    "answer": "jsonEncode()",
    "choices": [
      "jsonStringify()",
      "jsonEncode()",
      "toMap()",
      "serialize()"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "Widget ใดใช้สำหรับวาด UI โดยอัตโนมัติตามสถานะของการโหลดข้อมูลจาก Future",
    "code": "",
    "answer": "FutureBuilder",
    "choices": [
      "AsyncBuilder",
      "FutureBuilder",
      "StreamBuilder",
      "HTTPView"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "หากต้องการรับส่งข้อมูลแบบ Real-time ที่มีการเชื่อมต่อค้างไว้ต่อเนื่อง ควรเลือกเทคโนโลยีใด",
    "code": "",
    "answer": "WebSockets",
    "choices": [
      "REST API",
      "WebSockets",
      "FTP",
      "SOAP"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "เมื่อต้องประมวลผลการแปลงข้อมูล JSON ขนาดใหญ่มาก เพื่อไม่ให้กระทบการทำงานของ UI ควรใช้คำสั่งใดเพื่อทำใน Background",
    "code": "",
    "answer": "compute()",
    "choices": [
      "isolateRun()",
      "compute()",
      "backgroundParse()",
      "asyncTask()"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "ข้อใดระบุ HTTP Method ที่ใช้สำหรับการสร้างข้อมูลใหม่บนเซิร์ฟเวอร์ได้ถูกต้อง",
    "code": "",
    "answer": "POST",
    "choices": [
      "GET",
      "POST",
      "DELETE",
      "FETCH"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "ข้อใดเป็นแพลตฟอร์ม Cloud Backend ของ Google ที่สามารถเชื่อมต่อกับ Flutter ได้อย่างสะดวก",
    "code": "",
    "answer": "Firebase",
    "choices": [
      "AWS Lambda",
      "Firebase",
      "Azure App Service",
      "Heroku"
    ],
    "category": "การเชื่อมต่อเครือข่ายและการจัดการข้อมูล"
  },
  {
    "type": "m",
    "question": "การจัดเก็บข้อมูลแบบ Key-Value ขนาดเล็กอย่างง่ายลงบนเครื่องอุปกรณ์ นิยมใช้แพ็กเกจใด",
    "code": "",
    "answer": "shared_preferences",
    "choices": [
      "shared_preferences",
      "sqflite",
      "hive_db",
      "file_store"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "หากต้องการใช้งานฐานข้อมูลเชิงสัมพันธ์ (Relational Database) แบบ SQL บนตัวอุปกรณ์พกพา ควรเลือกใช้แพ็กเกจใด",
    "code": "",
    "answer": "sqflite (SQLite)",
    "choices": [
      "realm",
      "sqflite (SQLite)",
      "mongodb_mobile",
      "postgres_flutter"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "คลาสใดใน Dart ที่ใช้สำหรับการอ่านและเขียนไฟล์ระบบภายในเครื่อง",
    "code": "",
    "answer": "File (จาก dart:io)",
    "choices": [
      "File (จาก dart:io)",
      "FileReader",
      "DiskWriter",
      "StorageStream"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "แพ็กเกจ path_provider มีประโยชน์อย่างไรในการจัดการไฟล์",
    "code": "",
    "answer": "ช่วยค้นหาพาธไดเรกทอรีที่ถูกต้องบนเครื่องอุปกรณ์ เช่น Documents หรือ Temporary directory",
    "choices": [
      "ดาวน์โหลดไฟล์จากอินเทอร์เน็ต",
      "ช่วยค้นหาพาธไดเรกทอรีที่ถูกต้องบนเครื่องอุปกรณ์ เช่น Documents หรือ Temporary directory",
      "บีบอัดไฟล์ ZIP",
      "แปลงไฟล์ PDF เป็นภาพ"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "ข้อใดคือคำสั่ง SQL สำหรับบันทึกข้อมูลใหม่ลงในตารางของ SQLite",
    "code": "",
    "answer": "INSERT INTO",
    "choices": [
      "UPDATE",
      "INSERT INTO",
      "SELECT",
      "DELETE FROM"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "การจัดเก็บรหัสผ่านหรือ Token ที่ต้องการความปลอดภัยสูงบนเครื่องมือถือ ควรใช้การบันทึกรูปแบบใด",
    "code": "",
    "answer": "Secure Storage (flutter_secure_storage)",
    "choices": [
      "Shared Preferences แบบธรรมดา",
      "Secure Storage (flutter_secure_storage)",
      "บันทึกลงไฟล์ Text",
      "เก็บไว้ในตัวแประดับ Global"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "ข้อใด ไม่ใช่ รูปแบบประเภทข้อมูลหลักที่ shared_preferences รองรับบันทึก",
    "code": "",
    "answer": "Complex Nested Object",
    "choices": [
      "int",
      "String",
      "bool",
      "Complex Nested Object"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "เมื่อเปิดใช้งานฐานข้อมูล SQLite ใน Flutter การรันคำสั่งจัดการ SQL ควรเป็นไปในลักษณะใด",
    "code": "",
    "answer": "Asynchronous (Future / await)",
    "choices": [
      "Synchronous เท่านั้น",
      "Asynchronous (Future / await)",
      "ทำใน Main thread แบบบล็อกหน้าจอ",
      "ไม่ต้องใช้ await"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "บริการใดของ Firebase ที่ใช้สำหรับจัดเก็บข้อมูล NoSQL แบบ Real-time ที่นิยมใช้ใน Flutter",
    "code": "",
    "answer": "Cloud Firestore",
    "choices": [
      "Cloud Firestore",
      "Firebase Storage",
      "Cloud Functions",
      "Firebase Hosting"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "ข้อใดคือขั้นตอนแรกของการใช้งาน SQLite ในโปรเจกต์ Flutter",
    "code": "",
    "answer": "เพิ่มแพ็กเกจ sqflite และ path ลงใน pubspec.yaml",
    "choices": [
      "เขียนคำสั่ง SQL ใน main.dart ทันที",
      "เพิ่มแพ็กเกจ sqflite และ path ลงใน pubspec.yaml",
      "ติดตั้งโปรแกรม MySQL บนมือถือ",
      "ตั้งค่า Android Studio ใหม่"
    ],
    "category": "การจัดเก็บข้อมูลถาวรและฐานข้อมูล"
  },
  {
    "type": "m",
    "question": "การทดสอบโค้ดประเภท Unit Testing ใน Flutter มีวัตถุประสงค์หลักเพื่ออะไร",
    "code": "",
    "answer": "ทดสอบการทำงานของฟังก์ชัน คลาส หรือลอจิกเดี่ยวๆ",
    "choices": [
      "ทดสอบการทำงานของฟังก์ชัน คลาส หรือลอจิกเดี่ยวๆ",
      "ทดสอบ UI บนหน้าจอมือถือจริง",
      "ทดสอบการเลื่อนหน้าจอลิสต์",
      "ทดสอบการเชื่อมต่อเซิร์ฟเวอร์จริงทุกครั้ง"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "การทดสอบแบบ Widget Testing มีเป้าหมายในการตรวจสอบส่วนใด",
    "code": "",
    "answer": "ตรวจสอบการสร้างการตอบสนอง และปฏิสัมพันธ์ของ Widget UI",
    "choices": [
      "ตรวจสอบการสร้างการตอบสนอง และปฏิสัมพันธ์ของ Widget UI",
      "ตรวจสอบความเร็วของฮาร์ดดิสก์",
      "ตรวจสอบความเร็วในการดาวน์โหลดไฟล์",
      "ตรวจสอบโค้ดภาษา C++"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "คำสั่งใดใช้รันชุดการทดสอบ (Tests) ทั้งหมดในโปรเจกต์ Flutter",
    "code": "",
    "answer": "flutter test",
    "choices": [
      "flutter run test",
      "flutter test",
      "flutter check",
      "flutter verify"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "ชุดเครื่องมือช่วยดีบักและวิเคราะห์ประสิทธิภาพอย่างเป็นทางการของ Flutter เรียกว่าอะไร",
    "code": "",
    "answer": "DevTools",
    "choices": [
      "DevTools",
      "FlutterDebugger",
      "DartInspector",
      "AppProfiler"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "เครื่องมือ Flutter Inspector ใน DevTools ใช้สำหรับทำสิ่งใด",
    "code": "",
    "answer": "สำรวจโครงสร้าง Widget Tree และตรวจสอบตำแหน่งคุณสมบัติของ UI",
    "choices": [
      "แก้ไขการตั้งค่าเครือข่าย",
      "สำรวจโครงสร้าง Widget Tree และตรวจสอบตำแหน่งคุณสมบัติของ UI",
      "เขียนโค้ดภาษา Dart อัตโนมัติ",
      "คอมไพล์แอปเป็น APK"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "เมื่อเกิดข้อผิดพลาดรุนแรงแบบ RenderFlex overflowed บน UI สาเหตุหลักเกิดจากอะไร",
    "code": "",
    "answer": "ขนาดของ Widget ลูกเกินกว่าพื้นที่แสดงผลของ Parent (เช่น ขอบเกินใน Row/Column)",
    "choices": [
      "ลืมเชื่อมต่ออินเทอร์เน็ต",
      "ขนาดของ Widget ลูกเกินกว่าพื้นที่แสดงผลของ Parent (เช่น ขอบเกินใน Row/Column)",
      "ใช้เวอร์ชัน Dart เก่าเกินไป",
      "ไม่ได้ติดตั้ง Android Studio"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "การใช้งาน Mocking ในการทดสอบ Unit Test มีประโยชน์อย่างไร",
    "code": "",
    "answer": "จำลองการทำงานของบริการภายนอก เช่น HTTP Request เพื่อให้ทดสอบได้รวดเร็วและไม่กระทบระบบจริง",
    "choices": [
      "สร้างภาพหน้าจอแอปจำลอง",
      "จำลองการทำงานของบริการภายนอก เช่น HTTP Request เพื่อให้ทดสอบได้รวดเร็วและไม่กระทบระบบจริง",
      "แปลโค้ดเป็นภาษาอื่น",
      "เพิ่มความเร็วในการรันแอปบนสโตร์"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "บริการใดของ Firebase ที่ใช้ในการรับรายงานข้อผิดพลาดและ Crash ของแอปโดยอัตโนมัติ",
    "code": "",
    "answer": "Crashlytics",
    "choices": [
      "Crashlytics",
      "Analytics",
      "Performance Monitoring",
      "App Check"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "ในการสร้าง Widget Test คลาสใดที่ช่วยในการค้นหา Widget บน Tree เช่น find.text() หรือ find.byType()",
    "code": "",
    "answer": "CommonFinders (find)",
    "choices": [
      "CommonFinders (find)",
      "WidgetSearcher",
      "ElementLocator",
      "TreeFinder"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "เครื่องมือ CPU Profiler ใน DevTools ช่วยผู้พัฒนาในด้านใด",
    "code": "",
    "answer": "วิเคราะห์การใช้งานประมวลผลของหน่วยประมวลผลกลางเพื่อหาจุดที่ทำงานช้า",
    "choices": [
      "ตรวจจับขนาดไฟล์ติดตั้ง APK",
      "วิเคราะห์การใช้งานประมวลผลของหน่วยประมวลผลกลางเพื่อหาจุดที่ทำงานช้า",
      "ปรับเปลี่ยนธีมสีของแอป",
      "จัดการฐานข้อมูล SQLite"
    ],
    "category": "การทดสอบและการแก้ไขข้อผิดพลาด"
  },
  {
    "type": "m",
    "question": "เรนเดอร์ริ่งเอนจินรุ่นใหม่ของ Flutter ที่เข้ามาแทนที่ Skia เพื่อแก้ปัญหาเฟรมเรตร่วงเรียกว่าอะไร",
    "code": "",
    "answer": "Impeller",
    "choices": [
      "Impeller",
      "Vulkan",
      "MetalEngine",
      "Blink"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "การประมวลผลแบบแยกเธรดการทำงานอิสระในภาษา Dart เพื่อไม่ให้ UI กระตุกเรียกว่าอะไร",
    "code": "",
    "answer": "Isolates",
    "choices": [
      "Web Workers",
      "Isolates",
      "Threads",
      "Goroutines"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "เทคโนโลยี FFI (dart:ffi) ใน Flutter ใช้ประโยชน์ในเรื่องใด",
    "code": "",
    "answer": "เชื่อมต่อการทำงานกับโค้ดภาษา C หรือ C++ โดยตรง",
    "choices": [
      "เชื่อมต่อกับภาษา HTML5",
      "เชื่อมต่อการทำงานกับโค้ดภาษา C หรือ C++ โดยตรง",
      "แปลงโปรเจกต์เป็น iOS App ชนิด Swift",
      "สร้างภาพกราฟิก 3D"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "เทคนิค Code Obfuscation ในขั้นตอน Deployment มีวัตถุประสงค์หลักเพื่ออะไร",
    "code": "",
    "answer": "ซ่อนและถอดรหัสชื่อคลาส/ตัวแปรในไบนารี เพื่อป้องกันการทำ Reverse Engineering",
    "choices": [
      "เพิ่มความเร็วอินเทอร์เน็ต",
      "ซ่อนและถอดรหัสชื่อคลาส/ตัวแปรในไบนารี เพื่อป้องกันการทำ Reverse Engineering",
      "ลดขนาดไฟล์ภาพ",
      "เปลี่ยนสีหน้าจอแอป"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "หากต้องการบิลด์ไฟล์แอปพลิเคชันสำหรับนำไปติดตั้งบนอุปกรณ์ระบบปฏิบัติการ Android ต้องใช้คำสั่งใด",
    "code": "",
    "answer": "flutter build apk (หรือ appbundle)",
    "choices": [
      "flutter build apk (หรือ appbundle)",
      "flutter make android",
      "flutter compile android",
      "flutter export apk"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "การสร้าง App Flavors มีประโยชน์อย่างไรในกระบวนการพัฒนาแอปพลิเคชัน",
    "code": "",
    "answer": "แยกการตั้งค่าสภาพแวดล้อม เช่น Development, Staging และ Production ออกจากกัน",
    "choices": [
      "เพิ่มเอฟเฟกต์แอนิเมชัน",
      "แยกการตั้งค่าสภาพแวดล้อม เช่น Development, Staging และ Production ออกจากกัน",
      "ทำให้แอปใช้แบตเตอรี่น้อยลง",
      "แปลภาษาหน้าจออัตโนมัติ"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "เหตุใดการใส่คีย์เวิร์ด const หน้า Widget ที่ไม่เปลี่ยนแปลงจึงช่วยเพิ่มประสิทธิภาพ",
    "code": "",
    "answer": "ช่วยให้ Flutter นำ Widget เดิมกลับมาใช้ใหม่โดยไม่ต้อง Rebuild ใหม่ทุกครั้ง",
    "choices": [
      "ช่วยให้ Flutter นำ Widget เดิมกลับมาใช้ใหม่โดยไม่ต้อง Rebuild ใหม่ทุกครั้ง",
      "ช่วยลดขนาดไฟล์ APK ลง 50%",
      "ทำให้โค้ดทำงานแบบ Asynchronous",
      "ปิดการแสดงโฆษณาบนหน้าจอ"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "การจัดการเลเยอร์แอปพลิเคชันตามหลัก App Architecture ที่ดี ควรแยกออกเป็นเลเยอร์ใดบ้าง",
    "code": "",
    "answer": "UI Layer และ Data Layer (หรือ Domain Layer)",
    "choices": [
      "UI Layer และ Data Layer (หรือ Domain Layer)",
      "HTML Layer และ CSS Layer",
      "SQLite Layer และ MySQL Layer",
      "Main Layer และ Sub Layer"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "การคอมไพล์โปรเจกต์ Flutter Web ไปเป็น WebAssembly (WASM) มีจุดเด่นอย่างไร",
    "code": "",
    "answer": "เพิ่มความเร็วและประสิทธิภาพการประมวลผลบนเบราว์เซอร์ให้ใกล้เคียง Native",
    "choices": [
      "ทำให้ไม่ต้องเขียนภาษา Dart",
      "เพิ่มความเร็วและประสิทธิภาพการประมวลผลบนเบราว์เซอร์ให้ใกล้เคียง Native",
      "ทำให้เปิดเว็บได้โดยไม่ต้องใช้อินเทอร์เน็ต",
      "ยกเลิกการใช้ GPU เรนเดอร์"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  },
  {
    "type": "m",
    "question": "เครื่องมือ Pigeon ใน Flutter Native Interop ช่วยอำนวยความสะดวกในเรื่องใด",
    "code": "",
    "answer": "สร้างโค้ดสื่อสาร Platform Channel แบบ Type-safe ระหว่าง Dart กับ Native (Java/Kotlin/Swift)",
    "choices": [
      "จัดการไฟล์เสียง MP3",
      "สร้างโค้ดสื่อสาร Platform Channel แบบ Type-safe ระหว่าง Dart กับ Native (Java/Kotlin/Swift)",
      "บีบอัดภาพถ่าย",
      "ตรวจสอบตำแหน่ง GPS"
    ],
    "category": "ประสิทธิภาพ Architecture และ Deployment"
  }
];

module.exports = Questions;
