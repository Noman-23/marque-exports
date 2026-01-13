import { ChevronDown, ChevronRight } from 'lucide-react';
import styles from './accordion.module.css';
import { cn } from '@/util/cn';

export const AccordionItem = ({ title, content, open, toggle }) => {
  return (
    <div className={styles.accordionItem}>
      <div className={styles.accordionHeader} onClick={toggle}>
        <span>{title}</span>
        <span className={cn(styles.arrow, { [styles.open]: open })}>
          <ChevronRight size={25} />
        </span>
      </div>

      <div className={cn(styles.accordionContent, { [styles.open]: open }, '')}>
        <div className={styles.inner}>{content}</div>
      </div>
    </div>
  );
};
