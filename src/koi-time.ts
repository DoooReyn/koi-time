import { Koi, KoiPlugin } from "koi-core";

export const KoiTimeMacro = {
    /** 计时（以毫秒计）# 立刻 */
    ZERO: 0,
    /** 计时（以毫秒计）# 1 帧 */
    FRAME: 16,
    /** 计时（以毫秒计）# 1 秒钟 */
    SECOND: 1_000,
    /** 计时（以毫秒计）# 1 分钟 */
    MINUTE: 60_000,
    /** 计时（以毫秒计）# 1 小时 */
    HOUR: 3_600_000,
    /** 计时（以毫秒计）# 1 天 */
    DAY: 86_400_000,
    /** 计时（以毫秒计）# 1 周 */
    WEEK: 604_800_000,
    /** 计时（以毫秒计，按30天计算）# 1 月 */
    MONTH: 18_144_000_000,
};

@Koi.Reg("Time")
export class KoiTime extends KoiPlugin {
    override name = "Koi.Plugin.Time";
    override version = "1.0.0";
    override description: string = "时间日期插件";
    override author = "Koi Team | DoooReyn";
    override onAttach(): void {}
    override onDetach(): void {}

    /**
     * 获取当前时间
     */
    public now() {
        return Date.now();
    }

    /**
     * 获得日期对象
     */
    public date() {
        return new Date();
    }

    /**
     * 获得年份
     * @param d 日期对象
     */
    public year(d?: Date) {
        return (d || this.date()).getFullYear();
    }

    /**
     * 获得月份
     * @param d 日期对象
     */
    public month(d?: Date) {
        return (d || this.date()).getMonth() + 1;
    }

    /**
     * 获得月日
     * @param d 日期对象
     */
    public monthDay(d?: Date) {
        return (d || this.date()).getDate();
    }

    /**
     * 获得周天
     * @param d 日期对象
     * @param sunday7 默认将周日转换为第 7 天而不是第 0 天
     */
    public weekDay(d?: Date, sunday7: boolean = true) {
        let day = (d || this.date()).getDay();
        if (sunday7 && day == 0) {
            day = 7;
        }
        return day;
    }

    /**
     * 获得时辰
     * @param d 日期对象
     */
    public hour(d?: Date) {
        return (d || this.date()).getHours();
    }

    /**
     * 获得时分
     * @param d 日期对象
     */
    public minute(d?: Date) {
        return (d || this.date()).getMinutes();
    }

    /**
     * 获得秒数
     * @param d 日期对象
     */
    public second(d?: Date) {
        return (d || this.date()).getSeconds();
    }

    /**
     * 获得毫秒数
     * @param d 日期对象
     */
    public milliSecond(d?: Date) {
        return (d || this.date()).getMilliseconds();
    }

    /**
     * 获得时间戳
     * @param d 日期对象
     */
    public time(d?: Date) {
        return (d || this.date()).getTime();
    }

    /** 当前时间戳 */
    public timestamp() {
        return this.date().getTime();
    }

    /** 指定秒数后的时间戳 */
    public after(time: number) {
        return this.timestamp() + time * 1000;
    }

    /**
     * 结构化日期对象
     * @param d 日期对象
     */
    public structure(d?: Date) {
        d ??= this.date();
        return {
            YY: this.year(d),
            MM: this.month(d),
            DD: this.monthDay(d),
            hh: this.hour(d),
            mm: this.minute(d),
            ss: this.second(d),
            ms: this.milliSecond(d),
            tt: this.time(d),
        };
    }

    /**
     * 年-月-日
     * @param d 日期对象
     */
    public ymd(d?: Date) {
        const s = this.structure(d || this.date());
        return `${s.YY}-${s.MM}-${s.DD}`;
    }

    /**
     * 时:分:秒
     * @param d 日期对象
     */
    public hms(d?: Date) {
        const s = this.structure(d || this.date());
        return `${s.hh}:${s.mm}:${s.ss}`;
    }

    /**
     * 时:分:秒.毫秒
     * @param d 日期对象
     */
    public hmsc(d?: Date) {
        const s = this.structure(d || this.date());
        return `${s.hh}:${s.mm}:${s.ss}.${s.ms}`;
    }

    /**
     * 年-月-日 时:分:秒
     * @param d 日期对象
     */
    public full(d?: Date) {
        const s = this.structure(d || this.date());
        return `${s.YY}-${s.MM}-${s.DD} ${s.hh}:${s.mm}:${s.ss}`;
    }

    /**
     * 比较两个日期的时间差
     * @param d1 日期 1
     * @param d2 日期 2
     */
    public diff(d1: Date, d2?: Date) {
        return Math.abs(this.time(d2) - this.time(d1));
    }

    /**
     * 时间戳转换倒计时
     * @param stamp 时间戳
     */
    public fmtCD(
        stamp: number,
        unit: {
            day: "天"; //D
            hour: "小时"; //H
            minute: "分钟"; //M
            second: "秒"; //S
        },
    ): {
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
        text: string;
    } {
        let days = 0,
            hours = 0,
            minutes = 0,
            seconds = 0,
            text = "";
        const now = this.timestamp();
        const remaining = stamp - now;
        if (remaining > 0) {
            days = Math.floor(remaining / KoiTimeMacro.DAY);
            hours = Math.floor((remaining % KoiTimeMacro.DAY) / KoiTimeMacro.HOUR);
            minutes = Math.floor((remaining % KoiTimeMacro.HOUR) / KoiTimeMacro.MINUTE);
            seconds = Math.floor((remaining % KoiTimeMacro.MINUTE) / KoiTimeMacro.SECOND);
            if (days > 0) {
                text = `${days} ${unit.day} ${hours}${unit.hour} ${minutes}${unit.minute} ${seconds}${unit.second}`;
            } else if (hours > 0) {
                text = `${hours}${unit.hour} ${minutes}${unit.minute} ${seconds}${unit.second}`;
            } else if (minutes > 0) {
                text = `${minutes}${unit.minute} ${seconds}${unit.second}`;
            } else {
                text = `${seconds}${unit.second}`;
            }
        }
        return { days, hours, minutes, seconds, text };
    }

    /** 一帧的时间间隔(秒)转换缓存 */
    private framesCache = new Map<number, number>();

    /**
     * 一帧的时间间隔(秒)
     * @param fps 帧率(默认60帧)
     * @returns
     */
    public onePieceOf(fps: number = 60) {
        if (!this.framesCache.has(fps)) {
            this.framesCache.set(fps, 1 / fps);
        }
        return this.framesCache.get(fps)!;
    }

    /**
     * 秒数转日期形式（例如 100秒 => 01:40）
     * @param seconds 秒数
     * @returns
     */
    public secToDate(seconds: number) {
        seconds = seconds | 0;
        const hour = (seconds / 3600) | 0;
        const min = (seconds / 60) | 0;
        const sec = seconds % 60;
        const date: number[] = [];
        hour > 0 && date.push(hour);
        date.push(min);
        date.push(sec);
        return date.map((v) => v.toString().padStart(2, "0")).join(":");
    }

    /**
     * 秒数转毫秒数
     * @param sec 秒数
     * @returns
     */
    public sec2ms(sec: number) {
        return sec * 1000;
    }

    /**
     * 毫秒数转秒数
     * @param ms 毫秒数
     * @returns
     */
    public ms2sec(ms: number) {
        return ms / 1000;
    }

    /**
     * 模拟耗时操作
     * @param ms 毫秒数
     */
    public lag(ms: number) {
        const start = this.now();
        while (this.now() - start < ms) {}
    }

    /**
     * 等待
     * @param ms 毫秒数
     * @returns
     */
    public async wait(ms: number) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    /**
     * 格式化日期时间
     * 支持的格式化标记：
     * - YYYY: 四位数年份
     * - YY: 两位数年份
     * - MM: 两位数月份（01-12）
     * - M: 一位数月份（1-12）
     * - DD: 两位数日期（01-31）
     * - D: 一位数日期（1-31）
     * - HH: 两位数小时（00-23）
     * - H: 一位数小时（0-23）
     * - hh: 两位数小时（01-12）
     * - h: 一位数小时（1-12）
     * - mm: 两位数分钟（00-59）
     * - m: 一位数分钟（0-59）
     * - ss: 两位数秒钟（00-59）
     * - s: 一位数秒钟（0-59）
     * - SSS: 三位数毫秒（000-999）
     * - A: AM/PM
     * - a: am/pm
     * - Q: 季度（1-4）
     * - W: ISO周数（1-53）
     * - WW: 两位数ISO周数（01-53）
     * - E: 星期几（1-7，1表示周一）
     * - EE: 星期几（星期一至星期日）
     * @param format 格式化字符串
     * @param d 日期对象，默认为当前日期
     * @returns 格式化后的日期字符串
     */
    public format(format: string, d?: Date): string {
        d = d || this.date();
        
        const year = d.getFullYear();
        const month = d.getMonth() + 1;
        const date = d.getDate();
        const hours24 = d.getHours();
        const hours12 = hours24 % 12 || 12;
        const minutes = d.getMinutes();
        const seconds = d.getSeconds();
        const milliseconds = d.getMilliseconds();
        const day = d.getDay() || 7; // 转换为1-7，1表示周一
        
        // 计算季度
        const quarter = Math.ceil((month) / 3);
        
        // 计算ISO周数
        const startOfYear = new Date(year, 0, 1);
        const dayOfWeek = startOfYear.getDay() || 7;
        const firstThursday = 1 + (4 - dayOfWeek);
        const firstWeek = new Date(year, 0, firstThursday);
        const ms = d.getTime() - firstWeek.getTime();
        const days = Math.floor(ms / 86400000);
        const week = Math.floor(days / 7) + 1;
        
        // 星期几的中文表示
        const weekDayNames = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];
        
        const formatMap: Record<string, string> = {
            'YYYY': year.toString(),
            'YY': (year % 100).toString().padStart(2, '0'),
            'MM': month.toString().padStart(2, '0'),
            'M': month.toString(),
            'DD': date.toString().padStart(2, '0'),
            'D': date.toString(),
            'HH': hours24.toString().padStart(2, '0'),
            'H': hours24.toString(),
            'hh': hours12.toString().padStart(2, '0'),
            'h': hours12.toString(),
            'mm': minutes.toString().padStart(2, '0'),
            'm': minutes.toString(),
            'ss': seconds.toString().padStart(2, '0'),
            's': seconds.toString(),
            'SSS': milliseconds.toString().padStart(3, '0'),
            'A': hours24 < 12 ? 'AM' : 'PM',
            'a': hours24 < 12 ? 'am' : 'pm',
            'Q': quarter.toString(),
            'W': week.toString(),
            'WW': week.toString().padStart(2, '0'),
            'E': day.toString(),
            'EE': weekDayNames[day - 1]
        };
        
        // 替换格式化字符串
        let result = format;
        for (const [token, value] of Object.entries(formatMap)) {
            result = result.replace(new RegExp(token, 'g'), value);
        }
        
        return result;
    }

    /**
     * 获取日期的开始时间（00:00:00.000）
     * @param d 日期对象，默认为当前日期
     * @returns 日期的开始时间
     */
    public startOfDay(d?: Date): Date {
        d = d || this.date();
        return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
    }

    /**
     * 获取日期的结束时间（23:59:59.999）
     * @param d 日期对象，默认为当前日期
     * @returns 日期的结束时间
     */
    public endOfDay(d?: Date): Date {
        d = d || this.date();
        return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
    }

    /**
     * 获取月份的开始日期（1日 00:00:00.000）
     * @param d 日期对象，默认为当前日期
     * @returns 月份的开始日期
     */
    public startOfMonth(d?: Date): Date {
        d = d || this.date();
        return new Date(d.getFullYear(), d.getMonth(), 1, 0, 0, 0, 0);
    }

    /**
     * 获取月份的结束日期（月末 23:59:59.999）
     * @param d 日期对象，默认为当前日期
     * @returns 月份的结束日期
     */
    public endOfMonth(d?: Date): Date {
        d = d || this.date();
        return new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999);
    }

    /**
     * 获取年份的开始日期（1月1日 00:00:00.000）
     * @param d 日期对象，默认为当前日期
     * @returns 年份的开始日期
     */
    public startOfYear(d?: Date): Date {
        d = d || this.date();
        return new Date(d.getFullYear(), 0, 1, 0, 0, 0, 0);
    }

    /**
     * 获取年份的结束日期（12月31日 23:59:59.999）
     * @param d 日期对象，默认为当前日期
     * @returns 年份的结束日期
     */
    public endOfYear(d?: Date): Date {
        d = d || this.date();
        return new Date(d.getFullYear(), 11, 31, 23, 59, 59, 999);
    }

    /**
     * 获取周的开始日期（周一 00:00:00.000）
     * @param d 日期对象，默认为当前日期
     * @returns 周的开始日期
     */
    public startOfWeek(d?: Date): Date {
        d = d || this.date();
        const day = d.getDay() || 7; // 转换为1-7，1表示周一
        const diff = day - 1; // 计算与周一的差距
        return new Date(d.getFullYear(), d.getMonth(), d.getDate() - diff, 0, 0, 0, 0);
    }

    /**
     * 获取周的结束日期（周日 23:59:59.999）
     * @param d 日期对象，默认为当前日期
     * @returns 周的结束日期
     */
    public endOfWeek(d?: Date): Date {
        d = d || this.date();
        const day = d.getDay() || 7; // 转换为1-7，1表示周一
        const diff = 7 - day; // 计算与周日的差距
        return new Date(d.getFullYear(), d.getMonth(), d.getDate() + diff, 23, 59, 59, 999);
    }

    /**
     * 计算两个日期之间相差的天数
     * @param d1 日期1
     * @param d2 日期2，默认为当前日期
     * @returns 相差的天数（取绝对值）
     */
    public diffDays(d1: Date, d2?: Date): number {
        d2 = d2 || this.date();
        // 转换为UTC时间，避免夏令时等问题
        const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
        const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
        // 一天的毫秒数
        const MS_PER_DAY = 1000 * 60 * 60 * 24;
        // 计算差值并取绝对值
        return Math.abs(Math.floor((utc2 - utc1) / MS_PER_DAY));
    }

    /**
     * 计算两个日期之间相差的月数
     * @param d1 日期1
     * @param d2 日期2，默认为当前日期
     * @returns 相差的月数（取绝对值）
     */
    public diffMonths(d1: Date, d2?: Date): number {
        d2 = d2 || this.date();
        const months1 = d1.getFullYear() * 12 + d1.getMonth();
        const months2 = d2.getFullYear() * 12 + d2.getMonth();
        return Math.abs(months2 - months1);
    }

    /**
     * 计算两个日期之间相差的年数
     * @param d1 日期1
     * @param d2 日期2，默认为当前日期
     * @returns 相差的年数（取绝对值）
     */
    public diffYears(d1: Date, d2?: Date): number {
        d2 = d2 || this.date();
        return Math.abs(d2.getFullYear() - d1.getFullYear());
    }

    /**
     * 判断是否为闰年
     * @param year 年份，默认为当前年份
     * @returns 是否为闰年
     */
    public isLeapYear(year?: number): boolean {
        year = year || this.year();
        // 闰年规则：能被4整除但不能被100整除，或者能被400整除
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    /**
     * 获取指定月份的天数
     * @param year 年份，默认为当前年份
     * @param month 月份（1-12），默认为当前月份
     * @returns 月份的天数
     */
    public daysInMonth(year?: number, month?: number): number {
        year = year || this.year();
        month = month || this.month();
        // JavaScript中月份是0-11，需要转换
        return new Date(year, month, 0).getDate();
    }

    /**
     * 添加天数到指定日期
     * @param days 天数，可以为负数
     * @param d 日期对象，默认为当前日期
     * @returns 新的日期对象
     */
    public addDays(days: number, d?: Date): Date {
        d = d || this.date();
        const result = new Date(d);
        result.setDate(result.getDate() + days);
        return result;
    }

    /**
     * 添加月数到指定日期
     * @param months 月数，可以为负数
     * @param d 日期对象，默认为当前日期
     * @returns 新的日期对象
     */
    public addMonths(months: number, d?: Date): Date {
        d = d || this.date();
        const result = new Date(d);
        result.setMonth(result.getMonth() + months);
        return result;
    }

    /**
     * 添加年数到指定日期
     * @param years 年数，可以为负数
     * @param d 日期对象，默认为当前日期
     * @returns 新的日期对象
     */
    public addYears(years: number, d?: Date): Date {
        d = d || this.date();
        const result = new Date(d);
        result.setFullYear(result.getFullYear() + years);
        return result;
    }
}
