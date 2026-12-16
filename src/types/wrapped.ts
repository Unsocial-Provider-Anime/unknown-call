export interface WrappedData {
  year: number;
  top_prefix: {
    prefix: string;
    count: number;
  };
  busiest_month: {
    month: number;
    count: number;
    monthly_counts: Record<string, number>;
  };
  chronotype: {
    morning_count: number;
    afternoon_count: number;
    morning_percent: number;
    afternoon_percent: number;
    peak_time: string;
  };
  weekend_calls: number;
  cross_border: {
    first_date: string;
    count: number;
  };
}
