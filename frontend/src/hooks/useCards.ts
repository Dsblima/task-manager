import { useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { cardsService } from '../services/cards.service';
import type { CardDetailDto, CardDto } from '../types/domain';

export function useCards(): {
  readonly cards: readonly CardDto[];
  readonly loading: boolean;
  readonly refresh: () => Promise<void>;
  readonly createCard: (body: {
    title: string;
    description: string;
    estimatedHours: number;
    projectId: string;
    assignedTo?: string | null;
  }) => Promise<void>;
  readonly changeStatus: (id: string, status: CardDto['status']) => Promise<void>;
} {
  const { token } = useAuth();
  const [cards, setCards] = useState<readonly CardDto[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh(): Promise<void> {
    if (!token) {
      setCards([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const nextCards = await cardsService.list(token);
    setCards(nextCards);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, [token]);

  async function createCard(body: {
    title: string;
    description: string;
    estimatedHours: number;
    projectId: string;
    assignedTo?: string | null;
  }): Promise<void> {
    if (!token) {
      return;
    }

    await cardsService.create(token, body);
    await refresh();
  }

  async function changeStatus(id: string, status: CardDto['status']): Promise<void> {
    if (!token) {
      return;
    }

    await cardsService.changeStatus(token, id, { status });
    await refresh();
  }

  return { cards, loading, refresh, createCard, changeStatus };
}

export function useCard(cardId: string | null): {
  readonly card: CardDetailDto | null;
  readonly loading: boolean;
  readonly refresh: () => Promise<void>;
} {
  const { token } = useAuth();
  const [card, setCard] = useState<CardDetailDto | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh(): Promise<void> {
    if (!token || !cardId) {
      setCard(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const nextCard = await cardsService.get(token, cardId);
    setCard(nextCard);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, [token, cardId]);

  return { card, loading, refresh };
}

