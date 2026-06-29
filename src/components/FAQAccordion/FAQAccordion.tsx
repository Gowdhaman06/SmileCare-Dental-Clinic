'use client';

import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { FAQItem } from '@/types';
import styles from './FAQAccordion.module.css';

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={styles.accordion} role="presentation">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
          >
            <button
              className={styles.header}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-btn-${item.id}`}
              type="button"
            >
              <span>{item.question}</span>
              <FaChevronDown className={styles.icon} aria-hidden="true" />
            </button>
            <div
              id={`faq-panel-${item.id}`}
              className={styles.panel}
              role="region"
              aria-labelledby={`faq-btn-${item.id}`}
              style={{
                maxHeight: isOpen ? '250px' : '0px',
              }}
            >
              <div className={styles.content}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
