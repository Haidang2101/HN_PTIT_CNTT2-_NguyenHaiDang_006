import * as readline from "readline";


class Audience {
    private static nextId = 1;
    public id: number;
    constructor(public name: string, public email: string, public phone: string) {
        this.id = Audience.nextId++;
    }
    getDetails(): string {
        return `Khán giả #${this.id} - ${this.name} - Email: ${this.email} - Phone: ${this.phone}`;
    }
}

abstract class Movie {
    private static nextId = 1;
    public id: number;
    public isShowing: boolean = false;
    constructor(public title: string, public genre: string, public ticketPrice: number) {
        this.id = Movie.nextId++;
    }
    startShow() {
        this.isShowing = true;
    }
    stopShow() {
        this.isShowing = false;
    }
    abstract calculateTicketCost(quantity: number): number;
    abstract getSpecialOffers(): string[];
    abstract getMovieInfo(): string;
}

class ActionMovie extends Movie {
    constructor(title: string, ticketPrice: number) {
        super(title, "Hành động", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Miễn phí bắp rang", "Tặng poster"];
    }
    getMovieInfo(): string {
        return "Phim hành động gay cấn, kỹ xảo hoành tráng";
    }
}

class ComedyMovie extends Movie {
    constructor(title: string, ticketPrice: number) {
        super(title, "Hài", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        if (quantity > 4) {
            return this.ticketPrice * quantity * 0.9; 
        }
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Giảm 10% cho nhóm trên 4 người"];
    }
    getMovieInfo(): string {
        return "Phim hài nhẹ nhàng, vui nhộn";
    }
}

class AnimationMovie extends Movie {
    constructor(title: string, ticketPrice: number) {
        super(title, "Hoạt hình", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    }
    getMovieInfo(): string {
        return "Phim hoạt hình với hình ảnh sống động";
    }
}

class TicketBooking {
    private static nextId = 1;
    public bookingId: number;
    public totalPrice: number;
    constructor(public audience: Audience, public movie: Movie, public quantity: number) {
        this.bookingId = TicketBooking.nextId++;
        this.totalPrice = movie.calculateTicketCost(quantity);
    }
    getDetails(): string {
        return `Booking #${this.bookingId} - ${this.audience.name} đặt ${this.quantity} vé phim "${this.movie.title}" - Tổng: ${this.totalPrice}đ`;
    }
}

class Cinema {
    public movies: Movie[] = [];
    public audiences: Audience[] = [];
    public bookings: TicketBooking[] = [];

    addAudience(name: string, email: string, phone: string): Audience {
        const audience = new Audience(name, email, phone);
        this.audiences.push(audience);
        return audience;
    }

    addMovie(movie: Movie): void {
        movie.startShow();
        this.movies.push(movie);
    }

    bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null {
        const audience = this.findAudienceById(audienceId);
        const movie = this.findMovieById(movieId);
        if (!audience || !movie || !movie.isShowing) return null;
        const booking = new TicketBooking(audience, movie, quantity);
        this.bookings.push(booking);
        return booking;
    }

    cancelMovie(movieId: number): void {
        const movie = this.findMovieById(movieId);
        if (movie) movie.stopShow();
    }

    listShowingMovies(): void {
        const showing = this.movies.filter(m => m.isShowing);
        if (showing.length === 0) {
            console.log(" Không có phim nào đang chiếu.");
            return;
        }
        showing.forEach(m => {
            console.log(`#${m.id} - ${m.title} (${m.genre}) - Giá vé: ${m.ticketPrice}đ - ${m.getMovieInfo()}`);
        });
    }

    getMovieSpecialOffers(movieId: number): void {
        const movie = this.findMovieById(movieId);
        if (!movie) {
            console.log(" Không tìm thấy phim.");
            return;
        }
        console.log(`Ưu đãi của phim "${movie.title}":`);
        movie.getSpecialOffers().forEach(offer => console.log(`- ${offer}`));
    }

    findMovieById(id: number): Movie | undefined {
        return this.movies.find(m => m.id === id);
    }
    findAudienceById(id: number): Audience | undefined {
        return this.audiences.find(a => a.id === id);
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const cinema = new Cinema();

function showMenu() {
    console.log(`
===== MENU =====
1. Thêm khán giả mới
2. Thêm phim mới
3. Đặt vé
4. Ngừng chiếu phim
5. Hiển thị phim đang chiếu
6. Hiện thị các đặt vé của một khán giả
7. Tính và hiển thị tổng doanh thu
8. Đếm số lượng phim đang chiếu
9. Tìm kiếm và Hiển thị thông tin bằng mã định danh
10. Hiển thị ưu đãi của một phim
11. Thoát
================
`);
    rl.question("Chọn chức năng: ", (choice) => {
        switch (choice) {
            case "1":
                rl.question("Tên: ", name => {
                    rl.question("Email: ", email => {
                        rl.question("Số điện thoại: ", phone => {
                            const audience = cinema.addAudience(name, email, phone);
                            console.log(" Đã thêm:", audience.getDetails());
                            showMenu();
                        });
                    });
                });
                break;

            case "2":
                rl.question("Chọn loại phim (1: Hành động, 2: Hài, 3: Hoạt hình): ", type => {
                    rl.question("Tên phim: ", title => {
                        rl.question("Giá vé: ", priceStr => {
                            const price = parseFloat(priceStr);
                            let movie: Movie;
                            if (type === "1") movie = new ActionMovie(title, price);
                            else if (type === "2") movie = new ComedyMovie(title, price);
                            else movie = new AnimationMovie(title, price);
                            cinema.addMovie(movie);
                            console.log(" Đã thêm phim:", movie.title);
                            showMenu();
                        });
                    });
                });
                break;

            case "3":
                rl.question("ID khán giả: ", audIdStr => {
                    const audId = parseInt(audIdStr);
                    rl.question("ID phim: ", movIdStr => {
                        const movId = parseInt(movIdStr);
                        rl.question("Số lượng vé: ", qtyStr => {
                            const qty = parseInt(qtyStr);
                            const booking = cinema.bookTickets(audId, movId, qty);
                            if (booking) {
                                console.log(" Đặt vé thành công:", booking.getDetails());
                            } else {
                                console.log(" Đặt vé thất bại.");
                            }
                            showMenu();
                        });
                    });
                });
                break;

            case "4":
                rl.question("ID phim cần ngừng chiếu: ", idStr => {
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
                rl.question("ID phim: ", idStr => {
                    cinema.getMovieSpecialOffers(parseInt(idStr));
                    showMenu();
                });
                break;

             case "11":
                console.log(" bye bye user!");
                rl.close();
                break;

            default:
                console.log(" Lựa chọn không hợp lệ.");
                showMenu();
        }
    });
}

showMenu();
