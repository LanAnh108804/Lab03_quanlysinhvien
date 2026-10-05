"use strict";

var studentsData = [];
document.addEventListener("DOMContentLoaded", function () {
  loadStudents(); // Lắng nghe sự kiện Submit Form Modal

  var modalForm = document.getElementById("modalStudentForm");

  if (modalForm) {
    modalForm.addEventListener("submit", handleSaveStudent);
  }
}); // 1. Gọi API lấy danh sách

function loadStudents() {
  var response;
  return regeneratorRuntime.async(function loadStudents$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(fetch("http://localhost:8080/api/students"));

        case 3:
          response = _context.sent;

          if (!response.ok) {
            _context.next = 11;
            break;
          }

          _context.next = 7;
          return regeneratorRuntime.awrap(response.json());

        case 7:
          studentsData = _context.sent;
          renderStudents(studentsData);
          _context.next = 13;
          break;

        case 11:
          console.error("Không tải được danh sách sinh viên");
          document.getElementById("studentTableBody").innerHTML = "<tr><td colspan=\"6\" class=\"text-center text-danger\">Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u t\u1EEB m\xE1y ch\u1EE7!</td></tr>";

        case 13:
          _context.next = 19;
          break;

        case 15:
          _context.prev = 15;
          _context.t0 = _context["catch"](0);
          console.error("Lỗi kết nối:", _context.t0);
          document.getElementById("studentTableBody").innerHTML = "<tr><td colspan=\"6\" class=\"text-center text-danger\">L\u1ED7i k\u1EBFt n\u1ED1i t\u1EDBi m\xE1y ch\u1EE7!</td></tr>";

        case 19:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 15]]);
} // 2. Render danh sách ra bảng


function renderStudents(students) {
  var tbody = document.getElementById("studentTableBody");
  tbody.innerHTML = "";

  if (!students || students.length === 0) {
    tbody.innerHTML = "<tr><td colspan=\"6\" class=\"text-center\">Ch\u01B0a c\xF3 sinh vi\xEAn n\xE0o</td></tr>";
    return;
  }

  students.forEach(function (student) {
    var tr = document.createElement("tr");
    tr.innerHTML = "\n            <td>".concat(student.studentCode || '', "</td>\n            <td>").concat(student.fullName || '', "</td>\n            <td>").concat(student.email || '', "</td>\n            <td>").concat(student.phone || '', "</td>\n            <td>").concat(student.className || '', "</td>\n            <td class=\"text-end\">\n                <div class=\"d-flex justify-content-end gap-1\">\n                    <button class=\"btn btn-info btn-sm text-white btn-view\" title=\"Xem\">\n                        <i class=\"bi bi-eye\"></i>\n                    </button>\n                    <button class=\"btn btn-warning btn-sm text-dark btn-edit\" title=\"S\u1EEDa\">\n                        <i class=\"bi bi-pencil-square\"></i>\n                    </button>\n                </div>\n            </td>\n        "); // Bắt sự kiện trực tiếp cho nút Xem

    tr.querySelector(".btn-view").addEventListener("click", function () {
      openModal(student, "view");
    }); // Bắt sự kiện trực tiếp cho nút Sửa

    tr.querySelector(".btn-edit").addEventListener("click", function () {
      openModal(student, "edit");
    });
    tbody.appendChild(tr);
  });
} // 3. Hàm mở Modal


function openModal(student, mode) {
  if (!student) return; // Đổ dữ liệu vào Modal

  document.getElementById("modalStudentId").value = student.id || '';
  document.getElementById("modalStudentCode").value = student.studentCode || '';
  document.getElementById("modalFullName").value = student.fullName || '';
  document.getElementById("modalEmail").value = student.email || '';
  document.getElementById("modalPhone").value = student.phone || '';
  document.getElementById("modalClassName").value = student.className || '';
  var inputs = document.querySelectorAll("#modalStudentForm input");
  var btnSave = document.getElementById("btnSaveModal");
  var modalTitle = document.getElementById("modalTitle");

  if (mode === "view") {
    modalTitle.innerText = "Chi tiết sinh viên";
    inputs.forEach(function (input) {
      return input.disabled = true;
    });
    btnSave.style.display = "none";
  } else if (mode === "edit") {
    modalTitle.innerText = "Chỉnh sửa thông tin sinh viên";
    inputs.forEach(function (input) {
      return input.disabled = false;
    });
    document.getElementById("modalStudentCode").disabled = true; // Khóa mã SV

    btnSave.style.display = "inline-block";
  } // Hiển thị Modal theo Bootstrap 5 hoặc mở thủ công nếu thiếu JS Bootstrap


  var modalElement = document.getElementById('studentModal');

  if (window.bootstrap && window.bootstrap.Modal) {
    var studentModal = bootstrap.Modal.getOrCreateInstance(modalElement);
    studentModal.show();
  } else {
    // Fallback hiển thị nếu thiếu thư viện Bootstrap JS
    modalElement.classList.add("show");
    modalElement.style.display = "block";
    document.body.classList.add("modal-open");
  }
} // 4. Lưu dữ liệu cập nhật (PUT)


function handleSaveStudent(event) {
  var id, updatedData, response;
  return regeneratorRuntime.async(function handleSaveStudent$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          event.preventDefault();
          id = document.getElementById("modalStudentId").value;
          updatedData = {
            studentCode: document.getElementById("modalStudentCode").value,
            fullName: document.getElementById("modalFullName").value,
            email: document.getElementById("modalEmail").value,
            phone: document.getElementById("modalPhone").value,
            className: document.getElementById("modalClassName").value
          };
          _context2.prev = 3;
          _context2.next = 6;
          return regeneratorRuntime.awrap(fetch("http://localhost:8080/api/students/".concat(id), {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedData)
          }));

        case 6:
          response = _context2.sent;

          if (response.ok) {
            alert("Cập nhật thành công!");
            closeModal();
            loadStudents();
          } else {
            alert("Cập nhật thất bại!");
          }

          _context2.next = 13;
          break;

        case 10:
          _context2.prev = 10;
          _context2.t0 = _context2["catch"](3);
          console.error("Lỗi khi gửi dữ liệu:", _context2.t0);

        case 13:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[3, 10]]);
} // Hàm hỗ trợ đóng Modal


function closeModal() {
  var modalElement = document.getElementById('studentModal');

  if (window.bootstrap && window.bootstrap.Modal) {
    var instance = bootstrap.Modal.getInstance(modalElement);
    if (instance) instance.hide();
  } else {
    modalElement.classList.remove("show");
    modalElement.style.display = "none";
    document.body.classList.remove("modal-open");
  }
}