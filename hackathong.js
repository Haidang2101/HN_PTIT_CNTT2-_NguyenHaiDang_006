"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var Audience = /** @class */ (function () {
    function Audience(name, email, phone) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.id = Audience.nextId++;
    }
    Audience.prototype.getDetails = function () {
        return "Kh\u00E1n gi\u1EA3 #".concat(this.id, " - ").concat(this.name, " - Email: ").concat(this.email, " - Phone: ").concat(this.phone);
    };
    Audience.nextId = 1;
    return Audience;
}());
var Movie = /** @class */ (function () {
    function Movie(title, genre, ticketPrice) {
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = false;
        this.id = Movie.nextId++;
    }
    Movie.prototype.startShow = function () {
        this.isShowing = true;
    };
    Movie.prototype.stopShow = function () {
        this.isShowing = false;
    };
    Movie.nextId = 1;
    return Movie;
}());
var ActionMovie = /** @class */ (function (_super) {
    __extends(ActionMovie, _super);
    function ActionMovie(title, ticketPrice) {
        return _super.call(this, title, "Hành động", ticketPrice) || this;
    }
    ActionMovie.prototype.calculateTicketCost = function (quantity) {
        return this.ticketPrice * quantity;
    };
    ActionMovie.prototype.getSpecialOffers = function () {
        return ["Miễn phí bắp rang", "Tặng poster"];
    };
    ActionMovie.prototype.getMovieInfo = function () {
        return "Phim hành động gay cấn, kỹ xảo hoành tráng";
    };
    return ActionMovie;
}(Movie));
var ComedyMovie = /** @class */ (function (_super) {
    __extends(ComedyMovie, _super);
    function ComedyMovie(title, ticketPrice) {
        return _super.call(this, title, "Hài", ticketPrice) || this;
    }
    ComedyMovie.prototype.calculateTicketCost = function (quantity) {
        if (quantity > 4) {
            return this.ticketPrice * quantity * 0.9; // Giảm 10%
        }
        return this.ticketPrice * quantity;
    };
    ComedyMovie.prototype.getSpecialOffers = function () {
        return ["Giảm 10% cho nhóm trên 4 người"];
    };
    ComedyMovie.prototype.getMovieInfo = function () {
        return "Phim hài nhẹ nhàng, vui nhộn";
    };
    return ComedyMovie;
}(Movie));
var AnimationMovie = /** @class */ (function (_super) {
    __extends(AnimationMovie, _super);
    function AnimationMovie(title, ticketPrice) {
        return _super.call(this, title, "Hoạt hình", ticketPrice) || this;
    }
    AnimationMovie.prototype.calculateTicketCost = function (quantity) {
        return this.ticketPrice * quantity;
    };
    AnimationMovie.prototype.getSpecialOffers = function () {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    };
    AnimationMovie.prototype.getMovieInfo = function () {
        return "Phim hoạt hình với hình ảnh sống động";
    };
    return AnimationMovie;
}(Movie));
var TicketBooking = /** @class */ (function () {
    function TicketBooking(audience, movie, quantity) {
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.bookingId = TicketBooking.nextId++;
        this.totalPrice = movie.calculateTicketCost(quantity);
    }
    TicketBooking.prototype.getDetails = function () {
        return "Booking #".concat(this.bookingId, " - ").concat(this.audience.name, " \u0111\u1EB7t ").concat(this.quantity, " v\u00E9 phim \"").concat(this.movie.title, "\" - T\u1ED5ng: ").concat(this.totalPrice, "\u0111");
    };
    TicketBooking.nextId = 1;
    return TicketBooking;
}());
var Cinema = /** @class */ (function () {
    function Cinema() {
        this.movies = [];
        this.audiences = [];
        this.bookings = [];
    }
    Cinema.prototype.addAudience = function (name, email, phone) {
        var audience = new Audience(name, email, phone);
        this.audiences.push(audience);
        return audience;
    };
    Cinema.prototype.addMovie = function (movie) {
        movie.startShow();
        this.movies.push(movie);
    };
    Cinema.prototype.bookTickets = function (audienceId, movieId, quantity) {
        var audience = this.findAudienceById(audienceId);
        var movie = this.findMovieById(movieId);
        if (!audience || !movie || !movie.isShowing)
            return null;
        var booking = new TicketBooking(audience, movie, quantity);
        this.bookings.push(booking);
        return booking;
    };
    Cinema.prototype.cancelMovie = function (movieId) {
        var movie = this.findMovieById(movieId);
        if (movie)
            movie.stopShow();
    };
    Cinema.prototype.listShowingMovies = function () {
        var showing = this.movies.filter(function (m) { return m.isShowing; });
        if (showing.length === 0) {
            console.log(" Không có phim nào đang chiếu.");
            return;
        }
        showing.forEach(function (m) {
            console.log("#".concat(m.id, " - ").concat(m.title, " (").concat(m.genre, ") - Gi\u00E1 v\u00E9: ").concat(m.ticketPrice, "\u0111 - ").concat(m.getMovieInfo()));
        });
    };
    Cinema.prototype.getMovieSpecialOffers = function (movieId) {
        var movie = this.findMovieById(movieId);
        if (!movie) {
            console.log(" Không tìm thấy phim.");
            return;
        }
        console.log("\u01AFu \u0111\u00E3i c\u1EE7a phim \"".concat(movie.title, "\":"));
        movie.getSpecialOffers().forEach(function (offer) { return console.log("- ".concat(offer)); });
    };
    Cinema.prototype.findMovieById = function (id) {
        return this.movies.find(function (m) { return m.id === id; });
    };
    Cinema.prototype.findAudienceById = function (id) {
        return this.audiences.find(function (a) { return a.id === id; });
    };
    return Cinema;
}());
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var cinema = new Cinema();
function showMenu() {
    console.log("\n===== MENU =====\n1. Th\u00EAm kh\u00E1n gi\u1EA3 m\u1EDBi\n2. Th\u00EAm phim m\u1EDBi\n3. \u0110\u1EB7t v\u00E9\n4. Ng\u1EEBng chi\u1EBFu phim\n5. Hi\u1EC3n th\u1ECB phim \u0111ang chi\u1EBFu\n6. Hi\u1EC7n th\u1ECB c\u00E1c \u0111\u1EB7t v\u00E9 c\u1EE7a m\u1ED9t kh\u00E1n gi\u1EA3\n7. T\u00EDnh v\u00E0 hi\u1EC3n th\u1ECB t\u1ED5ng doanh thu\n8. \u0110\u1EBFm s\u1ED1 l\u01B0\u1EE3ng phim \u0111ang chi\u1EBFu\n9. T\u00ECm ki\u1EBFm v\u00E0 Hi\u1EC3n th\u1ECB th\u00F4ng tin b\u1EB1ng m\u00E3 \u0111\u1ECBnh danh\n10. Hi\u1EC3n th\u1ECB \u01B0u \u0111\u00E3i c\u1EE7a m\u1ED9t phim\n11. Tho\u00E1t\n================\n");
    rl.question("Chọn chức năng: ", function (choice) {
        switch (choice) {
            case "1":
                rl.question("Tên: ", function (name) {
                    rl.question("Email: ", function (email) {
                        rl.question("Số điện thoại: ", function (phone) {
                            var audience = cinema.addAudience(name, email, phone);
                            console.log(" Đã thêm:", audience.getDetails());
                            showMenu();
                        });
                    });
                });
                break;
            case "2":
                rl.question("Chọn loại phim (1: Hành động, 2: Hài, 3: Hoạt hình): ", function (type) {
                    rl.question("Tên phim: ", function (title) {
                        rl.question("Giá vé: ", function (priceStr) {
                            var price = parseFloat(priceStr);
                            var movie;
                            if (type === "1")
                                movie = new ActionMovie(title, price);
                            else if (type === "2")
                                movie = new ComedyMovie(title, price);
                            else
                                movie = new AnimationMovie(title, price);
                            cinema.addMovie(movie);
                            console.log(" Đã thêm phim:", movie.title);
                            showMenu();
                        });
                    });
                });
                break;
            case "3":
                rl.question("ID khán giả: ", function (audIdStr) {
                    var audId = parseInt(audIdStr);
                    rl.question("ID phim: ", function (movIdStr) {
                        var movId = parseInt(movIdStr);
                        rl.question("Số lượng vé: ", function (qtyStr) {
                            var qty = parseInt(qtyStr);
                            var booking = cinema.bookTickets(audId, movId, qty);
                            if (booking) {
                                console.log(" Đặt vé thành công:", booking.getDetails());
                            }
                            else {
                                console.log(" Đặt vé thất bại.");
                            }
                            showMenu();
                        });
                    });
                });
                break;
            case "4":
                rl.question("ID phim cần ngừng chiếu: ", function (idStr) {
                    cinema.cancelMovie(parseInt(idStr));
                    console.log(" Đã ngừng chiếu phim.");
                    showMenu();
                });
                break;
            case "5":
                cinema.listShowingMovies();
                showMenu();
                break;
            case "10":
                rl.question("ID phim: ", function (idStr) {
                    cinema.getMovieSpecialOffers(parseInt(idStr));
                    showMenu();
                });
                break;
            case "11":
                console.log(" Tạm biệt!");
                rl.close();
                break;
            default:
                console.log(" Lựa chọn không hợp lệ.");
                showMenu();
        }
    });
}
showMenu();
