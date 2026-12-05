import { LoanRepository, Loan, LoanStatus, LoanFilters } from './loan.repository';
import { ICreateLoanDTO } from '../dtos/loan.dto';

export class InMemoryLoanRepository implements LoanRepository {
  private readonly loans = new Map<number, Loan>();
  private nextId = 1;

  public async create(input: ICreateLoanDTO): Promise<Loan> {
    const loan: Loan = {
      ...input,
      id: this.nextId++,
      estado: 'PENDIENTE_APROBACION',
      createdAt: new Date().toISOString(),
      acceptedAt: null
    };
    this.loans.set(loan.id, loan);
    return { ...loan };
  }

  public async findAll(filters?: LoanFilters): Promise<Loan[]> {
    let result = Array.from(this.loans.values());
    if (filters && filters.roomId) {
      result = result.filter((loan) => loan.roomId === filters.roomId);
    }
    return result;
  }

  public async findById(id: number): Promise<Loan | null> {
    const loan = this.loans.get(id);
    return loan ? { ...loan } : null;
  }

  public async updateStatus(
    id: number,
    expectedStatus: LoanStatus,
    status: LoanStatus
  ): Promise<Loan | null> {
    const loan = this.loans.get(id);
    if (!loan) return null;

    // Validación condicional: solo actualiza si el estado actual coincide con el esperado
    if (loan.estado !== expectedStatus) {
      return null;
    }

    loan.estado = status;
    if (status !== 'PENDIENTE_APROBACION') {
      loan.acceptedAt = new Date().toISOString();
    }

    this.loans.set(id, loan);
    return { ...loan };
  }
}
